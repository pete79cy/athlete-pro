-- ============================================================
-- Migration 002: Parent role + parent_children relationship
-- ============================================================

-- 1. Add email to profiles so coaches can look up parents by email
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS email TEXT;

-- 2. Widen the role check to include 'parent'
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_role_check
  CHECK (role IN ('athlete', 'coach', 'admin', 'parent'));

-- 3. Update the new-user trigger to mirror email and handle 'parent' role
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role, email)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    COALESCE(new.raw_user_meta_data->>'role', 'athlete'),
    new.email
  )
  ON CONFLICT (id) DO UPDATE SET
    name  = EXCLUDED.name,
    role  = EXCLUDED.role,
    email = EXCLUDED.email;
  RETURN new;
END;
$$;

-- 4. parent_children: links one parent user to one or more athlete users
CREATE TABLE IF NOT EXISTS public.parent_children (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id  UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  athlete_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(parent_id, athlete_id)
);

ALTER TABLE public.parent_children ENABLE ROW LEVEL SECURITY;

-- Parent can see their own links
CREATE POLICY "parent_children: parent can read own"
  ON public.parent_children FOR SELECT
  USING (auth.uid() = parent_id);

-- Coaches and admins can manage all links
CREATE POLICY "parent_children: coach/admin can manage"
  ON public.parent_children FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('coach', 'admin')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('coach', 'admin')
    )
  );

-- 5. Allow parents to SELECT their child's performances
CREATE POLICY "performances: parent can view child"
  ON public.performances FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.parent_children
      WHERE parent_id = auth.uid()
        AND athlete_id = performances.user_id
    )
  );

-- 6. Allow parents to SELECT their child's profile
CREATE POLICY "profiles: parent can view child"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.parent_children
      WHERE parent_id = auth.uid()
        AND athlete_id = profiles.id
    )
  );
