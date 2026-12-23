ARON DIGITAL SYSTEM 3.0

FILES
- index.html: main ARON DIGITAL WEBSHOP
- studio.html: separate ARON DIGITAL STUDIO landing page
- admin.html: separate private admin panel
- config.js: Supabase project URL + anon key
- style.css: shared design
- supabase-setup.sql: database schema + row-level security policies

SETUP
1. Create a Supabase project.
2. Open SQL Editor and run supabase-setup.sql.
3. In Authentication > Users, create an admin user (email + strong password).
4. Copy Project URL and anon/public key from Project Settings > API into config.js.
5. Upload all files to the same hosting folder (for example Vercel/GitHub Pages-compatible static hosting).
6. Open index.html for the shop, studio.html for the studio, admin.html for admin.

IMPORTANT SECURITY NOTES
- Never put the Supabase service_role key in these files. Only use the anon/public key.
- The admin panel uses Supabase email/password authentication, not a hardcoded PIN.
- For a real public shop, add stronger order validation, spam protection (captcha/rate limits), and verify the admin role with a dedicated database role/table before launch. The included SQL uses authenticated users as admins; do not create ordinary public accounts.
- The order form stores contact details. Ask a parent/guardian to supervise setup, privacy notice, order handling, and any real sales.
- Orders are requests, not confirmed purchases. Payment is cash at agreed pickup/delivery only.
- Products are shared across devices because they live in Supabase, not browser localStorage.
