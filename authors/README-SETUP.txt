BIO-LOC 2027 AUTHOR PORTAL — VS CODE FOLDER

1. Extract the ZIP and open the BIO-LOC-2027-Portal folder in VS Code.
2. Open js/supabase-config.js. Replace YOUR_SUPABASE_PROJECT_URL and YOUR_SUPABASE_PUBLISHABLE_KEY with values from Supabase Dashboard > Project Settings > API.
3. Use ONLY the Publishable key (or legacy anon key) in browser code. Never place the service_role/secret key in this folder.
4. Install VS Code Live Server. Right-click index.html > Open with Live Server.
5. In Supabase > Authentication > URL Configuration, add local redirect URLs such as http://localhost:5500/** and http://127.0.0.1:5500/**. Set the local Site URL to http://localhost:5500 while testing.
6. Supabase Auth email/password sign-up and email confirmation must be enabled.
7. This frontend expects your existing tables/RLS, private abstract-pdfs bucket, and deployed submit-abstract Edge Function. The function must accept multipart fields title, category, abstract_text, keywords (JSON), authors (JSON), and pdf, and return {success:true, reference_no:"..."}.
8. Test registration, verify the email, sign in, and test with a dummy abstract PDF only. Do not use real conference submissions during development.

The frontend includes landing page, sign-up, sign-in, email callback, author dashboard, abstract submission and co-author fields. It does not yet include admin functions, revisions, withdrawal, or email notifications.

Before public launch, harden the Edge Function/database writes to be transactional, restrict CORS to the deployed portal origin, sanitize errors, validate official conference tracks, configure production SMTP/email, and test RLS/security. This is a development starter, not a production-certified portal.


SITE DESIGN INTEGRATION
All author portal pages now load css/site-shell.css and use the shared BIO-CHIP 2027 header, responsive navigation drawer, and conference footer. Existing Supabase scripts, forms, and backend workflows have been retained.
