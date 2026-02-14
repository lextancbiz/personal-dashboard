-- Run in Supabase SQL Editor: Project → SQL Editor → New query.
-- Creates tables and allows the anon key to read/write (single-user dashboard, no auth).

CREATE TABLE IF NOT EXISTS schedule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS accomplishments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT,
  occurred_at DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mental_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Allow anon (used by the app with NEXT_PUBLIC_SUPABASE_ANON_KEY) to access all rows.
-- For a single-user dashboard with no login, this is acceptable.
ALTER TABLE schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE accomplishments ENABLE ROW LEVEL SECURITY;
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;
ALTER TABLE mental_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anon all on schedule" ON schedule FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Allow anon all on accomplishments" ON accomplishments FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Allow anon all on todos" ON todos FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Allow anon all on mental_notes" ON mental_notes FOR ALL TO anon USING (true) WITH CHECK (true);
