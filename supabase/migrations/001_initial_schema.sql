-- ============================================================
-- AthletePro - Full Database Schema with Row Level Security
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. PROFILES (extends auth.users)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL DEFAULT '',
  role        TEXT NOT NULL DEFAULT 'athlete'
                CHECK (role IN ('athlete', 'coach', 'admin')),
  sport       TEXT NOT NULL DEFAULT 'Swimming',
  age         INTEGER,
  gender      TEXT CHECK (gender IN ('male', 'female', 'other')),
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PERFORMANCES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.performances (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  event       TEXT NOT NULL,
  value       NUMERIC(10, 3) NOT NULL,
  unit        TEXT NOT NULL DEFAULT 'seconds',
  date        DATE NOT NULL,
  notes       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. QUALIFICATION STANDARDS (shared / admin-managed)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.qualification_standards (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event            TEXT NOT NULL,
  age_group        TEXT NOT NULL CHECK (age_group IN ('U14', 'U16', 'U18', 'U20', 'senior')),
  gender           TEXT NOT NULL CHECK (gender IN ('male', 'female', 'all')),
  level            TEXT NOT NULL CHECK (level IN ('regional', 'national', 'international')),
  unit             TEXT NOT NULL DEFAULT 'seconds',
  threshold        NUMERIC(10, 3) NOT NULL,
  higher_is_better BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE public.profiles               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performances           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qualification_standards ENABLE ROW LEVEL SECURITY;

-- PROFILES policies
CREATE POLICY "profiles: user can manage own"
  ON public.profiles FOR ALL
  USING  (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles: coaches & admins can view all"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('coach', 'admin')
    )
  );

-- PERFORMANCES policies
CREATE POLICY "performances: user can manage own"
  ON public.performances FOR ALL
  USING  (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "performances: coaches & admins can view all"
  ON public.performances FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('coach', 'admin')
    )
  );

-- QUALIFICATION STANDARDS policies
CREATE POLICY "standards: everyone can read"
  ON public.qualification_standards FOR SELECT
  USING (true);

CREATE POLICY "standards: only admins can write"
  ON public.qualification_standards FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

-- ============================================================
-- TRIGGER: auto-create profile after signup
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'athlete')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- TRIGGER: updated_at timestamp
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- SEED: Qualification Standards (Swimming)
-- ============================================================
INSERT INTO public.qualification_standards
  (event, age_group, gender, level, unit, threshold, higher_is_better)
VALUES
  ('100m Freestyle',         'U18', 'male',   'national', 'seconds', 53.0,  false),
  ('200m Backstroke',        'U18', 'male',   'national', 'seconds', 130.0, false),
  ('50m Butterfly',          'U16', 'female', 'national', 'seconds', 29.0,  false),
  ('200m Individual Medley', 'U16', 'female', 'national', 'seconds', 150.0, false),
  ('100m Breaststroke',      'U18', 'male',   'national', 'seconds', 70.0,  false),
  ('50m Freestyle',          'U14', 'female', 'national', 'seconds', 30.0,  false),
  ('50m Freestyle',          'U14', 'male',   'national', 'seconds', 28.0,  false),
  ('100m Freestyle',         'U16', 'female', 'national', 'seconds', 60.0,  false),
  ('200m Freestyle',         'U18', 'male',   'national', 'seconds', 115.0, false),
  ('400m Freestyle',         'U20', 'male',   'national', 'seconds', 245.0, false),
  ('100m Butterfly',         'U18', 'female', 'national', 'seconds', 65.0,  false),
  ('200m Breaststroke',      'U18', 'male',   'national', 'seconds', 150.0, false)
ON CONFLICT DO NOTHING;
