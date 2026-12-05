/*
# Create waitlist table for Indépo early-access signups

1. New Tables
- `waitlist`
  - `id` (uuid, primary key, auto-generated)
  - `email` (text, unique, not null) — the visitor's email address
  - `created_at` (timestamptz, defaults to now()) — signup timestamp
2. Security
- Enable RLS on `waitlist`.
- Grant INSERT and SELECT to `anon` + `authenticated` so the no-auth
  frontend can submit emails and check for duplicates via the anon key.
  SELECT is intentionally public so the signup form can detect an
  already-registered email and show a friendly message.
- INSERT policy allows anyone (anon + authenticated) to add a row.
  This is a single-tenant, no-auth marketing waitlist: anyone may join.
3. Notes
- No user_id column or auth dependency — this is a public waitlist.
- UNIQUE constraint on email prevents duplicate signups at the DB level.
*/

CREATE TABLE IF NOT EXISTS waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON waitlist TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_waitlist" ON waitlist;
CREATE POLICY "anon_select_waitlist" ON waitlist FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_waitlist" ON waitlist;
CREATE POLICY "anon_insert_waitlist" ON waitlist FOR INSERT
  TO anon, authenticated WITH CHECK (true);
