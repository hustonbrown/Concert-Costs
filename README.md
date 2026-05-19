# Concert Cost Tracker

Track concert spending, fun ratings, and which shows were the best value.

## Quick start

1. Copy `.env.local.example` to `.env.local` and add your Supabase keys (see below).
2. Run `npm install`
3. Run `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

**Important:** After creating or editing `.env.local`, stop the dev server (Ctrl+C) and run `npm run dev` again.

## Environment variables

Get these from Supabase → **Concert Costs** project → **Connect** or **Settings → API Keys**:

- `NEXT_PUBLIC_SUPABASE_URL` — Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Publishable key (or legacy anon public key)

Never put a service role or secret key in this file.

## Deploy on Vercel

1. Push this repo to GitHub and import it in [Vercel](https://vercel.com).
2. In your Vercel project, go to **Settings → Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your **anon public** key (starts with `eyJ`, not `sb_publishable_`)
3. Apply to **Production**, **Preview**, and **Development**.
4. Redeploy after saving variables.

Without these variables, the Vercel build will fail or the live app cannot connect to Supabase.

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS + daisyUI
- Supabase (Auth + Postgres with Row Level Security)
- Recharts
