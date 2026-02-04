-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (will be linked to Supabase Auth in Stage 4)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Preferences table
CREATE TABLE IF NOT EXISTS public.preferences (
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
  cheap BOOLEAN DEFAULT false,
  low_crowd BOOLEAN DEFAULT false,
  fast BOOLEAN DEFAULT false,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Trips table
CREATE TABLE IF NOT EXISTS public.trips (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  time TIME NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert Mock Data
INSERT INTO public.users (email) VALUES ('demo@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.preferences (user_id, cheap, low_crowd, fast)
SELECT id, true, false, true FROM public.users WHERE email = 'demo@example.com'
ON CONFLICT (user_id) DO NOTHING;
