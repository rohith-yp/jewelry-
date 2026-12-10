-- ============================================================================
-- Migration: 004_jewellery_sets_metadata.sql
-- Project: Bohra's Jewellery (feature/admin-management)
-- Purpose: Add optional admin-managed card and showcase metadata columns to
--          public.jewellery_sets without altering existing records, categories,
--          images, join relationships, or RLS policies.
-- ============================================================================

ALTER TABLE public.jewellery_sets
  ADD COLUMN IF NOT EXISTS collection_label TEXT
    CHECK (collection_label IS NULL OR char_length(btrim(collection_label)) <= 120),
  ADD COLUMN IF NOT EXISTS material_purity TEXT
    CHECK (material_purity IS NULL OR char_length(btrim(material_purity)) <= 120),
  ADD COLUMN IF NOT EXISTS short_description TEXT
    CHECK (short_description IS NULL OR char_length(btrim(short_description)) <= 400);
