-- ==============================================================================
-- RICHY & ROSHINI WEDDING WEBSITE — HARDENED SUPABASE POSTGRESQL SCHEMA
-- ==============================================================================

-- 1. Create Blessings Table
CREATE TABLE IF NOT EXISTS public.blessings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
    message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
    relationship TEXT CHECK (relationship IS NULL OR char_length(relationship) <= 80),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.blessings ENABLE ROW LEVEL SECURITY;

-- Drop any legacy overly-permissive policies cleanly
DROP POLICY IF EXISTS "Allow public read of approved blessings" ON public.blessings;
DROP POLICY IF EXISTS "Allow public insert of pending blessings" ON public.blessings;
DROP POLICY IF EXISTS "Allow service role full access to blessings" ON public.blessings;

-- Public read ONLY approved blessings
CREATE POLICY "Allow public read of approved blessings"
    ON public.blessings FOR SELECT
    TO anon, authenticated
    USING (status = 'approved');

-- Server-only moderation/writes via service_role
CREATE POLICY "Allow service role full access to blessings"
    ON public.blessings FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);
