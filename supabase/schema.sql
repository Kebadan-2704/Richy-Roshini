-- ==============================================================================
-- RICHY & DR ROSHINI WEDDING WEBSITE — SUPABASE DATABASE SCHEMA
-- ==============================================================================

-- 1. Create Blessings Table
CREATE TABLE IF NOT EXISTS public.blessings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    message TEXT NOT NULL,
    relationship TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create RSVPs Table
CREATE TABLE IF NOT EXISTS public.rsvps (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    guests_count INTEGER NOT NULL DEFAULT 1 CHECK (guests_count >= 1 AND guests_count <= 20),
    attendance TEXT NOT NULL CHECK (attendance IN ('attending', 'declined')),
    message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.blessings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- 4. Blessings RLS Policies
-- Allow anyone to read approved blessings for the public wall
CREATE POLICY "Allow public read of approved blessings"
    ON public.blessings FOR SELECT
    USING (status = 'approved');

-- Allow anyone to submit a new blessing (moderated as pending)
CREATE POLICY "Allow public insert of pending blessings"
    ON public.blessings FOR INSERT
    WITH CHECK (status = 'pending');

-- Allow service role full management of blessings (Admin Moderation)
CREATE POLICY "Allow service role full access to blessings"
    ON public.blessings FOR ALL
    USING (true)
    WITH CHECK (true);

-- 5. RSVPs RLS Policies
-- Allow anyone to submit an RSVP
CREATE POLICY "Allow public insert of rsvps"
    ON public.rsvps FOR INSERT
    WITH CHECK (true);

-- Allow service role full management of rsvps (Admin Dashboard)
CREATE POLICY "Allow service role full access to rsvps"
    ON public.rsvps FOR ALL
    USING (true)
    WITH CHECK (true);

-- 6. Initial Blessings Seed
INSERT INTO public.blessings (id, name, relationship, message, status, created_at)
VALUES
    ('bless-1', 'Rev. Vasanth Sathyanathan', 'Trinity Prayer House, Madukkarai', 'May the God of peace sanctify your union through and through. As you step into holy matrimony, may His grace be the anchor of your home and His love your guiding light.', 'approved', now()),
    ('bless-2', 'Pastor P. Christopher', 'Miracle AG Church, Wellington', 'Rejoicing with Richy and Dr. Roshini on this blessed occasion! May your home be a sanctuary of faith, love, and heavenly joy for all generations.', 'approved', now()),
    ('bless-3', 'Loving Family & Elders', 'Coimbatore & Coonoor', 'Our heartfelt prayers and abundant blessings to our dear Richy and Roshini. May your lives together reflect God''s eternal love and everlasting happiness.', 'approved', now()),
    ('bless-4', 'Colleagues & Friends', 'Target & Kinder Trust Family', 'Warmest congratulations to the wonderful couple! Richy''s inspiring leadership and Dr. Roshini''s gentle healing hands make a match truly made in heaven.', 'approved', now())
ON CONFLICT (id) DO NOTHING;
