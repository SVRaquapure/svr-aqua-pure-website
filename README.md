# SVR Aqua Pure Water Solutions website

A responsive blue-and-white business website designed for GitHub Pages.

## Included
- Home, About, Products, Services, AMC, Service Booking and Contact sections
- WhatsApp product enquiries and booking-message handoff
- Mobile responsive navigation
- Admin dashboard scaffold with Supabase Auth
- Supabase SQL with Row Level Security for private booking records

## Business details configured
- WhatsApp: +91 81850 01953
- Email: venureddyv06@gmail.com
- Address: Vasavi Nagar-2, Buchireddypalem, SPSR Nellore, Andhra Pradesh

## Important: what works immediately
The public website and WhatsApp enquiry / booking flow work after publishing. The service form opens WhatsApp with a pre-filled message; the customer must press Send. It does not silently store a booking in a database.

## Set up secure admin booking storage (Supabase)
GitHub Pages is static hosting. It cannot run a private server or safely store an admin password. The included dashboard uses Supabase Authentication and Row Level Security. Complete these steps before relying on the admin area:

1. Create a project at https://supabase.com and keep access to its owner account private.
2. In Supabase, open SQL Editor and run all contents of `supabase_setup.sql`.
3. Open Project Settings / API (or Data API settings) and copy the Project URL and anon/publishable key. Never copy the `service_role` key.
4. In `admin.js`, replace `PASTE_YOUR_SUPABASE_PROJECT_URL` and `PASTE_YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY` with those public project values.
5. In Supabase Authentication, create an admin user with your business email. Use a strong, unique password and enable email confirmation if available.
6. Find the admin user's UUID in Authentication > Users. In SQL Editor, run:
   `insert into public.admin_users (user_id) values ('PASTE-ADMIN-USER-UUID-HERE');`
7. Publish the updated files again. Open `admin.html` and sign in with that admin account.

The `service_bookings` table is protected by Row Level Security: public users can insert requests but cannot read them; only UUIDs added to `admin_users` can read/update booking records. Do not add a public SELECT policy. Do not expose a service-role key in browser code.

### Important limitation / next integration
At present, the public booking form sends a pre-filled WhatsApp message. To store online bookings in Supabase automatically as well, add a Supabase insert call to `script.js` using the same project URL and anon key, and validate/rate-limit submissions (ideally with a serverless function or CAPTCHA). Do not claim a booking is received until the customer presses Send or a successful database insert is confirmed.

## Publish using GitHub Pages on Android
1. Extract the ZIP file on your phone.
2. Open GitHub in your browser or app and create a public repository named `svr-aqua-pure-website`.
3. Upload `index.html`, `style.css`, `script.js`, `admin.html`, `admin.js`, `supabase_setup.sql` and `README.md` to the repository root (not inside another nested folder).
4. Open repository Settings > Pages.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/(root)`, then Save.
7. Wait for GitHub Pages to publish. Your address will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/svr-aqua-pure-website/`
8. Open the link on your phone and test all sections and WhatsApp actions.

## Before sharing widely
- Confirm the shop's exact map pin and add it to Google Business Profile.
- Replace any product illustrations with your actual product photos and add model-specific prices only after confirming them.
- Test WhatsApp on a phone with the business number.
- Confirm the actual inclusions and exclusions of each AMC plan.
- Add a privacy notice and a customer consent statement if you later collect booking details in a database.
