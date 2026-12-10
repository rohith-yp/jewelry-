-- ============================================================================
-- Migration: 005_recent_activity_controls.sql
-- Project: Bohra's Jewellery (feature/admin-management)
-- Purpose: Add database-backed hide/restore tracking for the Admin Dashboard
--          "Recently Updated Photographs" list on public.jewellery_images
--          without deleting photographs, Storage objects, or set links.
-- ============================================================================

ALTER TABLE public.jewellery_images
  ADD COLUMN IF NOT EXISTS hide_from_recent BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS recent_activity_hidden_at TIMESTAMPTZ NULL;

CREATE INDEX IF NOT EXISTS idx_jewellery_images_recent_activity
  ON public.jewellery_images (updated_at DESC)
  WHERE hide_from_recent = false;

NOTIFY pgrst, 'reload schema';
