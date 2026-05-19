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

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS + daisyUI
- Supabase (Auth + Postgres with Row Level Security)
- Recharts
