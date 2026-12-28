export const MIGRATION_SQL = `
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  name text NOT NULL,
  locale text NOT NULL DEFAULT 'fa',
  calendar text NOT NULL DEFAULT 'jalali',
  theme text NOT NULL DEFAULT 'blossom',
  cycle_length integer NOT NULL DEFAULT 28,
  period_length integer NOT NULL DEFAULT 5,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS daily_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date date NOT NULL,
  period_status text NOT NULL,
  flow text,
  symptoms jsonb NOT NULL DEFAULT '[]'::jsonb,
  mood text,
  notes text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, date)
);

CREATE TABLE IF NOT EXISTS reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type text NOT NULL,
  time text NOT NULL DEFAULT '09:00',
  enabled boolean NOT NULL DEFAULT true,
  UNIQUE (user_id, type)
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS theme text NOT NULL DEFAULT 'blossom';
`;
