const BUSINESS_PHONE = "918185001953";
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".product-enquire").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product || "Product enquiry";
    const message = `Hello SVR Aqua Pure, I am interested in: ${product}. Please share available models, features and price.`;
    window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});

document.getElementById("bookingForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello SVR Aqua Pure, I would like to request a service.",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("mobile")}`,
    `Area: ${data.get("area")}`,
    `Purifier brand/model: ${data.get("brand") || "Not specified"}`,
    `Requirement: ${data.get("service")}`,
    `Details: ${data.get("message") || "Not specified"}`
  ].join("\n");
  document.getElementById("formStatus").textContent = "WhatsApp is opening. Please check the details and press Send to submit your request.";
  window.open(`https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
