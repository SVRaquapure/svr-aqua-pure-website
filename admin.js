// Configure these two public values after creating your Supabase project.
// The anon/publishable key is intended for browser use. NEVER put a service_role key here.
const SUPABASE_URL = "PASTE_YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "PASTE_YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY";
let supabaseClient = null;
const statusEl = document.getElementById("adminStatus");
const noticeEl = document.getElementById("setupNotice");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");

function configured() {
  return SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") &&
    SUPABASE_ANON_KEY.length > 30 && !SUPABASE_ANON_KEY.includes("PASTE_");
}
function setStatus(message) { statusEl.textContent = message; }
if (configured() && window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  noticeEl.classList.add("hidden");
  checkSession();
} else {
  loginForm.querySelectorAll("input,button").forEach(el => el.disabled = true);
}
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!supabaseClient) return;
  setStatus("Signing in…");
  const { error } = await supabaseClient.auth.signInWithPassword({
    email: document.getElementById("adminEmail").value.trim(),
    password: document.getElementById("adminPassword").value
  });
  if (error) return setStatus(error.message);
  await loadBookings();
});
document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (!supabaseClient) return;
  await supabaseClient.auth.signOut();
  dashboard.classList.add("hidden");
  setStatus("Signed out.");
});
document.getElementById("refreshBtn").addEventListener("click", loadBookings);
async function checkSession() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) await loadBookings();
}
async function loadBookings() {
  setStatus("Loading requests…");
  const { data, error } = await supabaseClient.from("service_bookings")
    .select("id,created_at,name,mobile,area,brand,service,message,status")
    .order("created_at", { ascending: false }).limit(200);
  if (error) {
    dashboard.classList.add("hidden");
    setStatus("Could not load requests. Check your admin role and database policies: " + error.message);
    return;
  }
  const rows = document.getElementById("bookingRows");
  rows.replaceChildren();
  if (!data.length) {
    const tr = document.createElement("tr"); const td = document.createElement("td");
    td.colSpan = 5; td.textContent = "No service requests found."; tr.append(td); rows.append(tr);
  }
  data.forEach(item => {
    const tr = document.createElement("tr");
    const values = [
      new Date(item.created_at).toLocaleString(),
      `${item.name}\n${item.brand || ""}`,
      `${item.mobile}\n${item.area}`,
      `${item.service}\n${item.message || ""}`,
      item.status || "New"
    ];
    values.forEach(value => { const td = document.createElement("td"); td.textContent = value; tr.append(td); });
    rows.append(tr);
  });
  dashboard.classList.remove("hidden");
  setStatus(`Showing ${data.length} latest request(s).`);
}
