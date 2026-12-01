-- ==============================================================================
-- RICHY & ROSHINI WEDDING WEBSITE — HARDENED SUPABASE POSTGRESQL SCHEMA
-- ==============================================================================

-- 1. Create Blessings Table
CREATE TABLE IF NOT EXISTS public.blessings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 80),
    message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 800),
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

-- 3. Initial Approved Blessings Seed
INSERT INTO public.blessings (id, name, relationship, message, status, created_at)
VALUES
    ('bless-1', 'Rev. Vasanth Sathyanathan', 'Church & Pastors', 'May the God of peace sanctify your union through and through. As you step into holy matrimony, may His grace be the anchor of your home and His love your guiding light.', 'approved', now()),
    ('bless-2', 'Pastor P. Christopher', 'Church & Pastors', 'Rejoicing with Richy and Roshini on this blessed occasion! May your home be a sanctuary of faith, love, and heavenly joy for all generations.', 'approved', now()),
    ('bless-3', 'Loving Family & Elders', 'Family & Elders', 'Our heartfelt prayers and abundant blessings to our dear Richy and Roshini. May your lives together reflect God''s eternal love and everlasting happiness.', 'approved', now()),
    ('bless-4', 'Dear Friends & Well-Wishers', 'Friends & Colleagues', 'Warmest congratulations to the wonderful couple! Wishing you a lifetime anchored in faith, laughter, and abundant grace.', 'approved', now())
ON CONFLICT (id) DO NOTHING;
