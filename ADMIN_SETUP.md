# DepreBot Private Admin Dashboard Setup

Participants take the test freely **with no login**. Every completed screening saves silently to your Supabase database via Vercel serverless functions, and **only you** can open **`https://deprebot.vercel.app/admin`** with your admin password.

## Step 1: Update Your Supabase Table Schema

1. Open your **Supabase Dashboard** (`deprebot` project) → **SQL Editor** → **New query**.
2. Paste all of [supabase/admin_schema.sql](./supabase/admin_schema.sql) and click **Run**.

*(This allows no-login participant submissions and blocks direct browser reads so only your password-protected `/admin` API can read responses.)*

## Step 2: Add 3 Environment Variables in Vercel

1. Open **Vercel Dashboard** → your **`deprebot`** project → **Settings** → **Environment Variables**.
2. Add these 3 variables:
   - `SUPABASE_URL` = `https://oinvgtohbssiadnvqubo.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` = your **`secret` / `service_role` key** from **Supabase → Settings → API Keys** *(server-only — never shared in browser code)*
   - `ADMIN_PASSWORD` = any strong password you choose for logging into `/admin`
3. Click **Save**, then trigger a **Redeploy** in Vercel (**Deployments → ⋯ → Redeploy**).

## Step 3: Open Your Admin Dashboard

Visit **`https://deprebot.vercel.app/admin`**, enter your `ADMIN_PASSWORD`, and you can:
- See the **total number of completed tests**, average Section B score, average App Score (Section C), and flagged (`Q9 > 0` or score `≥ 43`) count.
- View the **Depression Level Breakdown** chart.
- Search & filter every submission.
- Click **View** on any person to inspect **every single answer** (Section A, Clinical Characteristics, Section B Q1–Q21, and Section C Q1–Q5).
- Click **Export CSV (Excel)** to download all responses as a spreadsheet.
