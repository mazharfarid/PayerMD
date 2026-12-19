-- ============================================================
-- PayerMD Website - Supabase PostgreSQL Schema
-- Run this SQL in your Supabase SQL Editor
-- ============================================================

-- 1. Demo / Consultation Requests Table
CREATE TABLE IF NOT EXISTS public.demo_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  practice_name TEXT NOT NULL,
  specialty TEXT,
  provider_count TEXT,
  ehr_system TEXT,
  monthly_claims TEXT,
  preferred_date TEXT,
  notes TEXT,
  source_page TEXT DEFAULT '/schedule-a-demo',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  practice_name TEXT,
  topic TEXT,
  message TEXT NOT NULL,
  source_page TEXT DEFAULT '/contact',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Newsletter / Whitepaper Downloads Table
CREATE TABLE IF NOT EXISTS public.resource_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  full_name TEXT,
  resource_slug TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous public inserts (for website lead forms) while blocking public reads
CREATE POLICY "Allow public insert on demo_requests"
  ON public.demo_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public insert on contact_inquiries"
  ON public.contact_inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public insert on resource_leads"
  ON public.resource_leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Helpful indexes for admin triage
CREATE INDEX IF NOT EXISTS idx_demo_requests_created_at ON public.demo_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON public.contact_inquiries (created_at DESC);

