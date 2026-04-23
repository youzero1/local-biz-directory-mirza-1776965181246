-- LocalBiz Directory — listings table migration
-- Run this in your Supabase SQL Editor or via the Database panel

CREATE TABLE IF NOT EXISTS listings (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT NOT NULL,
  website     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Optional: unique constraint on email to prevent duplicate listings
-- ALTER TABLE listings ADD CONSTRAINT listings_email_unique UNIQUE (email);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to read all listings
CREATE POLICY "listings_anon_select"
  ON listings
  FOR SELECT
  TO anon
  USING (true);

-- Allow anonymous users to insert new listings (public submission)
CREATE POLICY "listings_anon_insert"
  ON listings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Indexes for search performance
CREATE INDEX IF NOT EXISTS listings_business_name_idx ON listings USING gin(to_tsvector('english', business_name));
CREATE INDEX IF NOT EXISTS listings_created_at_idx ON listings(created_at DESC);
