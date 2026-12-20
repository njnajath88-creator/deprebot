# Supabase Google Login & Database Setup (Free Tier)

Follow these 4 quick steps to enable **Sign in with Google** and automatically save all **DepreBot** participant responses for **CSV / Excel export**.

## Step 1: Create a Free Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in.
2. Click **New project**, name it `deprebot`, choose a region near you, and create it.
3. Open **SQL Editor** → **New query**, paste the contents of [supabase/schema.sql](./supabase/schema.sql), and click **Run**.

## Step 2: Turn On Google Login in Supabase

1. Open [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → **Create Credentials** → **OAuth client ID** → **Web application**.
   - Under **Authorized redirect URIs**, paste the callback URL shown in **Supabase Dashboard → Authentication → Sign In / Providers → Google** (it looks like `https://<your-project-ref>.supabase.co/auth/v1/callback`).
2. Copy your **Client ID** and **Client Secret** from Google Cloud Console.
3. Back in **Supabase Dashboard → Authentication → Sign In / Providers → Google**, toggle it **On**, paste the **Client ID** and **Client Secret**, and click **Save**.
4. In **Supabase Dashboard → Authentication → URL Configuration**:
   - Set **Site URL** to `https://deprebot.vercel.app`
   - Under **Redirect URLs**, add `https://deprebot.vercel.app/**` (and `http://127.0.0.1:3000/**` for local testing).

## Step 3: Paste Your Supabase Keys Into DepreBot

1. In **Supabase Dashboard → Project Settings → API**, copy:
   - **Project URL**
   - **anon / publishable key**
2. Paste both values into [public/supabase-config.js](./public/supabase-config.js):
   ```js
   export const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
   export const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
   ```
3. Commit and push to GitHub—Vercel will automatically redeploy **https://deprebot.vercel.app/** with live Google Login!

## Step 4: View & Export Responses as CSV / Excel

1. Open **Supabase Dashboard → Table Editor → `deprebot_submissions`**.
2. Click **Export → Export to CSV** anytime to download all participant responses (Section A, Clinical Characteristics, Section B score/level/answers, and Section C score/answers).
