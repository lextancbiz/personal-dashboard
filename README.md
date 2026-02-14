# Personal Dashboard

A Next.js personal dashboard with Today's Schedule, Accomplishments, To-Do List, and Mental Notes. Uses [Supabase](https://supabase.com) for data and follows the [Supabase Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs).

## Local setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create a Supabase project**

   Go to [database.new](https://database.new) or the [Supabase dashboard](https://supabase.com/dashboard) and create a project.

3. **Environment variables**

   Copy `.env.example` to `.env.local` and add your Supabase credentials from **Project Settings → API** (or the **Connect** dialog):

   - `NEXT_PUBLIC_SUPABASE_URL` — Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon public key (or use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` with the new key format)

   Optionally set `NEXT_PUBLIC_USER_NAME` for the greeting (default: Alexis).

4. **Database schema and RLS**

   In the Supabase **SQL Editor**, run the contents of `scripts/schema.sql`. This creates the tables and RLS policies so the app can read/write with the anon key.

5. **Run the app**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push the repo to GitHub and import it in [Vercel](https://vercel.com).
2. In the project, go to **Settings → Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Optionally `NEXT_PUBLIC_USER_NAME`
3. Deploy. The dashboard will use your Supabase project.

## Tech stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- [Supabase](https://supabase.com) (`@supabase/supabase-js`) for database via the Supabase client (no raw Postgres connection)
- Single-user (no auth); name is configurable via env
