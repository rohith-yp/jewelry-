-- ============================================================================
-- Migration: 003_custom_jewellery_sets.sql
-- Project: Bohra's Jewellery (feature/admin-management)
-- Purpose: Add Custom Jewellery Set Management tables without modifying or
--          affecting existing jewellery_categories or jewellery_images tables.
-- ============================================================================

-- 1. Create jewellery_sets table
CREATE TABLE IF NOT EXISTS public.jewellery_sets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 200),
  slug TEXT UNIQUE NOT NULL CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description TEXT,
  cover_image_id UUID REFERENCES public.jewellery_images(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Create jewellery_set_items join table
-- Note:
--   - Deleting a set cascades to remove only its join rows (never photographs).
--   - Deleting a photograph still referenced by a set is restricted (ON DELETE RESTRICT)
--     until removed from sets, guaranteeing set composition integrity.
CREATE TABLE IF NOT EXISTS public.jewellery_set_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  set_id UUID NOT NULL REFERENCES public.jewellery_sets(id) ON DELETE CASCADE,
  image_id UUID NOT NULL REFERENCES public.jewellery_images(id) ON DELETE RESTRICT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT jewellery_set_items_set_image_unique UNIQUE (set_id, image_id)
);

-- 3. Indexes for public showcase filtering, slug lookup, ordering, and FK joins
CREATE INDEX IF NOT EXISTS idx_jewellery_sets_published_sort
  ON public.jewellery_sets (is_published, sort_order ASC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_jewellery_sets_cover_image_id
  ON public.jewellery_sets (cover_image_id);

CREATE INDEX IF NOT EXISTS idx_jewellery_set_items_set_sort
  ON public.jewellery_set_items (set_id, sort_order ASC, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_jewellery_set_items_image_id
  ON public.jewellery_set_items (image_id);

-- 4. Automatic updated_at trigger on jewellery_sets
CREATE OR REPLACE FUNCTION public.set_jewellery_sets_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_jewellery_sets_updated_at ON public.jewellery_sets;
CREATE TRIGGER trg_jewellery_sets_updated_at
  BEFORE UPDATE ON public.jewellery_sets
  FOR EACH ROW
  EXECUTE FUNCTION public.set_jewellery_sets_updated_at();

-- 5. Enable Row Level Security (RLS) on both new tables
ALTER TABLE public.jewellery_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jewellery_set_items ENABLE ROW LEVEL SECURITY;

-- 6. Public read-only RLS policies (only published sets & published designs)
DROP POLICY IF EXISTS "Public can read published jewellery sets" ON public.jewellery_sets;
CREATE POLICY "Public can read published jewellery sets"
  ON public.jewellery_sets
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Public can read published set items for published sets" ON public.jewellery_set_items;
CREATE POLICY "Public can read published set items for published sets"
  ON public.jewellery_set_items
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.jewellery_sets s
      WHERE s.id = jewellery_set_items.set_id
        AND s.is_published = true
    )
    AND EXISTS (
      SELECT 1
      FROM public.jewellery_images img
      WHERE img.id = jewellery_set_items.image_id
        AND img.is_published = true
    )
  );

-- 7. Restrict all direct client writes from anon & authenticated roles
-- Server-side admin routes use the service_role client guarded by requireAdminSession().
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.jewellery_sets FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.jewellery_set_items FROM anon, authenticated;

DROP POLICY IF EXISTS "Deny direct insert on jewellery_sets" ON public.jewellery_sets;
CREATE POLICY "Deny direct insert on jewellery_sets"
  ON public.jewellery_sets
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny direct update on jewellery_sets" ON public.jewellery_sets;
CREATE POLICY "Deny direct update on jewellery_sets"
  ON public.jewellery_sets
  FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny direct delete on jewellery_sets" ON public.jewellery_sets;
CREATE POLICY "Deny direct delete on jewellery_sets"
  ON public.jewellery_sets
  FOR DELETE
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny direct insert on jewellery_set_items" ON public.jewellery_set_items;
CREATE POLICY "Deny direct insert on jewellery_set_items"
  ON public.jewellery_set_items
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny direct update on jewellery_set_items" ON public.jewellery_set_items;
CREATE POLICY "Deny direct update on jewellery_set_items"
  ON public.jewellery_set_items
  FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny direct delete on jewellery_set_items" ON public.jewellery_set_items;
CREATE POLICY "Deny direct delete on jewellery_set_items"
  ON public.jewellery_set_items
  FOR DELETE
  TO anon, authenticated
  USING (false);
