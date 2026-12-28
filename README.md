# MASROOF PWA — deployment package

This package converts the uploaded MASROOF HTML prototype into an installable Progressive Web App with Supabase email/password authentication and per-user cloud sync.

## Privacy model
- Each account has an independent private data row.
- There is no family administrator and no shared transaction feed.
- Supabase Row Level Security (RLS) restricts each signed-in user to their own row (`auth.uid() = user_id`).
- Do not disable RLS or expose a Supabase `service_role` key in the browser.

## 1. Create the database
1. Create a project at https://supabase.com.
2. Open **SQL Editor** in the Supabase dashboard.
3. Run all statements in `schema.sql`.
4. In **Authentication → URL Configuration**, add your deployed website URL to Site URL and Redirect URLs.
5. Decide whether to require email confirmation under **Authentication → Providers → Email**.

## 2. Configure the app
1. Open `supabase-config.js`.
2. Replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_PUBLIC_KEY` with the Project URL and anon/public key from **Project Settings → API**.
3. Never use the `service_role` key in this file.

## 3. Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder to its root.
2. Sign in at https://vercel.com and import that repository.
3. Use the default static deployment settings (no build command; output/root directory is the repository root).
4. Deploy. The app should be served over HTTPS.
5. Add the resulting Vercel URL to Supabase Authentication URL Configuration.

You can also deploy the folder with another static host that supports HTTPS.

## 4. Install on iPhone
1. Open the deployed HTTPS URL in Safari.
2. Tap Share → Add to Home Screen → Add.
3. Repeat on each family member's device. Each person signs up with their own email and password.

## 5. Existing local data
If the old MASROOF data exists in the same browser under the legacy `masroof` localStorage key, the app attempts to import it into the first account that signs in on that browser when that account has no cloud record. Verify the imported totals before deleting any old backup. Other devices/accounts do not receive that data.

## Important limitations / next hardening
- This is a first deployable cloud-sync conversion, not a security audit or financial-grade product certification.
- Cloud saves are debounced; use a stable connection and wait briefly after edits before closing the app.
- The current data model stores one JSON document per user. For a small private family tool this is simple, but it is not ideal for advanced multi-device simultaneous editing. A normalized transaction table and conflict handling would be the next upgrade.
- The existing HTML app's original features are retained; no bank integrations or automatic bank transaction imports are included.
