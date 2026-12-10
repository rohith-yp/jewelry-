import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseServerClient } from "./supabase";
import {
  isMissingSetsMetadataColumnsError,
  isMissingSetsSchemaError,
} from "./supabase-sets";
import {
  CATEGORY_EDITORIAL_FALLBACKS,
  STORAGE_BUCKET_NAME,
  type PublicJewellerySet,
  type PublicJewellerySetItem,
  type PublicSetDetailResponse,
  type PublicSetsResponse,
  type PublicShowcaseCategory,
  type PublicShowcaseImage,
  type PublicShowcaseResponse,
} from "../image-management";

function assertServerContext(): void {
  if (typeof window !== "undefined") {
    throw new Error(
      "Security Violation: Public Supabase showcase loader must only execute on the server.",
    );
  }
}

interface RawPublicCategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
}

interface RawPublicImageRow {
  id: string;
  category_id: string;
  design_name: string;
  description: string | null;
  storage_path: string;
  alt_text: string | null;
  is_primary: boolean;
  is_published: boolean;
  sort_order: number;
}

interface RawPublicSetRow {
  id: string;
  name: string;
  slug: string;
  collection_label?: string | null;
  material_purity?: string | null;
  short_description?: string | null;
  description: string | null;
  cover_image_id: string | null;
  is_published: boolean;
  sort_order: number;
}

interface RawPublicSetItemRow {
  id: string;
  set_id: string;
  image_id: string;
  sort_order: number;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function buildPublishedSetsList(
  supabase: SupabaseClient,
  rawSets: RawPublicSetRow[],
  rawSetItems: RawPublicSetItemRow[],
  publishedImageById: Map<string, PublicShowcaseImage>,
): PublicJewellerySet[] {
  const result: PublicJewellerySet[] = [];

  for (const setRow of rawSets) {
    // Defense-in-depth: strictly exclude unpublished sets
    if (setRow.is_published !== true) continue;

    const items: PublicJewellerySetItem[] = [];
    for (const joinRow of rawSetItems) {
      if (joinRow.set_id !== setRow.id) continue;
      const img = publishedImageById.get(joinRow.image_id);
      // Defense-in-depth: unpublished photographs are strictly excluded from sets
      if (!img) continue;

      items.push({
        id: img.id,
        setItemId: joinRow.id,
        categoryId: img.categoryId,
        categoryName: img.categoryName,
        categorySlug: img.categorySlug,
        designName: img.designName,
        description: img.description,
        altText: img.altText,
        imageUrl: img.imageUrl,
        isPrimary: img.isPrimary,
        sortOrder: joinRow.sort_order,
      });
    }

    // Resolve cover only from published photographs; fallback cleanly to first published set item
    const coverImg =
      setRow.cover_image_id && publishedImageById.has(setRow.cover_image_id)
        ? publishedImageById.get(setRow.cover_image_id)!
        : items[0]
          ? publishedImageById.get(items[0].id) ?? null
          : null;

    result.push({
      id: setRow.id,
      name: setRow.name,
      slug: setRow.slug,
      collectionLabel: (setRow.collection_label ?? "").trim(),
      materialPurity: (setRow.material_purity ?? "").trim(),
      shortDescription: (setRow.short_description ?? "").trim(),
      description: setRow.description ?? "",
      coverImageId: coverImg ? coverImg.id : null,
      coverImageUrl: coverImg ? coverImg.imageUrl : null,
      coverAltText: coverImg ? coverImg.altText || coverImg.designName : setRow.name,
      sortOrder: setRow.sort_order,
      publishedDesignCount: items.length,
      items,
    });
  }

  return result;
}

async function fetchPublishedSetsWithMap(
  supabase: SupabaseClient,
  publishedImageById: Map<string, PublicShowcaseImage>,
  onlySlug?: string,
): Promise<{ sets: PublicJewellerySet[]; unavailable: boolean }> {
  const buildSetsQuery = (includeMetadataColumns: boolean) => {
    let q = includeMetadataColumns
      ? supabase
          .from("jewellery_sets")
          .select(
            "id, name, slug, collection_label, material_purity, short_description, description, cover_image_id, is_published, sort_order",
          )
          .eq("is_published", true)
      : supabase
          .from("jewellery_sets")
          .select("id, name, slug, description, cover_image_id, is_published, sort_order")
          .eq("is_published", true);
    if (onlySlug) {
      q = q.eq("slug", onlySlug);
    } else {
      q = q
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
    }
    return q;
  };

  const initialRes = await buildSetsQuery(true);
  let setsData: unknown = initialRes.data;
  let setsError = initialRes.error;
  if (setsError && isMissingSetsMetadataColumnsError(setsError)) {
    const legacyRes = await buildSetsQuery(false);
    setsData = legacyRes.data;
    setsError = legacyRes.error;
  }
  if (setsError) {
    if (isMissingSetsSchemaError(setsError)) {
      // Migration not yet executed: degrade cleanly without crashing storefront
      return { sets: [], unavailable: false };
    }
    return { sets: [], unavailable: true };
  }

  const rawSets = ((setsData ?? []) as RawPublicSetRow[]).filter(
    (s) => s.is_published === true,
  );
  if (rawSets.length === 0) {
    return { sets: [], unavailable: false };
  }

  const setIds = rawSets.map((s) => s.id);
  const { data: itemsData, error: itemsError } = await supabase
    .from("jewellery_set_items")
    .select("id, set_id, image_id, sort_order")
    .in("set_id", setIds)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (itemsError) {
    if (isMissingSetsSchemaError(itemsError)) {
      return { sets: [], unavailable: false };
    }
    return { sets: [], unavailable: true };
  }

  const sets = buildPublishedSetsList(
    supabase,
    rawSets,
    (itemsData ?? []) as RawPublicSetItemRow[],
    publishedImageById,
  );

  return { sets, unavailable: false };
}

/**
 * Fetches all categories, published photographs (is_published = true),
 * and published custom jewellery sets from Supabase for public storefront consumption.
 * Fails gracefully if Supabase is unreachable or set tables are not yet migrated.
 */
export async function getPublicShowcase(): Promise<PublicShowcaseResponse> {
  assertServerContext();

  try {
    const supabase = getSupabaseServerClient();

    const [categoriesResult, imagesResult] = await Promise.all([
      supabase
        .from("jewellery_categories")
        .select("id, name, slug, description, sort_order")
        .order("sort_order", { ascending: true }),
      supabase
        .from("jewellery_images")
        .select(
          "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order",
        )
        .eq("is_published", true)
        .order("is_primary", { ascending: false })
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
    ]);

    if (categoriesResult.error || imagesResult.error) {
      return { categories: [], images: [], sets: [], unavailable: true };
    }

    const rawCategories = (categoriesResult.data ?? []) as RawPublicCategoryRow[];
    // Defense-in-depth: strictly exclude any row where is_published is not explicitly true
    const rawImages = ((imagesResult.data ?? []) as RawPublicImageRow[]).filter(
      (row) => row.is_published === true,
    );

    const categoryById = new Map<string, RawPublicCategoryRow>(
      rawCategories.map((cat) => [cat.id, cat]),
    );

    const images: PublicShowcaseImage[] = [];
    const publishedImageById = new Map<string, PublicShowcaseImage>();
    for (const row of rawImages) {
      const isDedicatedSetMedia = row.storage_path.startsWith("sets/");
      const cat = categoryById.get(row.category_id);
      if (!cat && !isDedicatedSetMedia) continue;

      const { data: pubData } = supabase.storage
        .from(STORAGE_BUCKET_NAME)
        .getPublicUrl(row.storage_path);

      const mapped: PublicShowcaseImage = {
        id: row.id,
        categoryId: row.category_id,
        categoryName: isDedicatedSetMedia ? "Custom Sets" : cat!.name,
        categorySlug: isDedicatedSetMedia ? "custom-sets" : cat!.slug,
        designName: row.design_name,
        description: row.description ?? "",
        altText: row.alt_text,
        imageUrl: pubData.publicUrl,
        isPrimary: row.is_primary,
        sortOrder: row.sort_order,
      };

      publishedImageById.set(row.id, mapped);
      // Exclude dedicated custom-set photographs (`sets/...`) from the 5-category showcase deck
      if (!isDedicatedSetMedia) {
        images.push(mapped);
      }
    }

    const { sets } = await fetchPublishedSetsWithMap(supabase, publishedImageById);

    const categories: PublicShowcaseCategory[] = rawCategories.map((cat) => {
      const catImages = images.filter((img) => img.categoryId === cat.id);
      const primary = catImages.find((img) => img.isPrimary) ?? catImages[0] ?? null;

      return {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        description:
          cat.description ?? CATEGORY_EDITORIAL_FALLBACKS[cat.slug.toLowerCase()] ?? "",
        sortOrder: cat.sort_order,
        primaryImageUrl: primary ? primary.imageUrl : null,
        primaryAltText: primary ? primary.altText || primary.designName : null,
        publishedCount: catImages.length,
      };
    });

    return {
      categories,
      images,
      sets,
      unavailable: false,
    };
  } catch {
    return { categories: [], images: [], sets: [], unavailable: true };
  }
}

/**
 * Fetches all published custom jewellery sets for public listing.
 */
export async function getPublicSets(): Promise<PublicSetsResponse> {
  assertServerContext();
  const showcase = await getPublicShowcase();
  if (showcase.unavailable) {
    return { sets: [], unavailable: true };
  }
  return {
    sets: showcase.sets ?? [],
    unavailable: false,
  };
}

/**
 * Fetches a single published custom jewellery set by slug with only published included designs.
 * Returns set: null if slug is invalid, missing, or belongs to an unpublished set.
 */
export async function getPublicSetBySlug(slugInput: string): Promise<PublicSetDetailResponse> {
  assertServerContext();

  const normalizedSlug = slugInput.trim().toLowerCase();
  if (!SLUG_RE.test(normalizedSlug)) {
    return { set: null, unavailable: false };
  }

  try {
    const supabase = getSupabaseServerClient();
    const [categoriesResult, imagesResult] = await Promise.all([
      supabase
        .from("jewellery_categories")
        .select("id, name, slug, description, sort_order"),
      supabase
        .from("jewellery_images")
        .select(
          "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order",
        )
        .eq("is_published", true),
    ]);

    if (categoriesResult.error || imagesResult.error) {
      return { set: null, unavailable: true };
    }

    const categoryById = new Map<string, RawPublicCategoryRow>(
      ((categoriesResult.data ?? []) as RawPublicCategoryRow[]).map((cat) => [cat.id, cat]),
    );

    const publishedImageById = new Map<string, PublicShowcaseImage>();
    for (const row of (imagesResult.data ?? []) as RawPublicImageRow[]) {
      if (row.is_published !== true) continue;
      const isDedicatedSetMedia = row.storage_path.startsWith("sets/");
      const cat = categoryById.get(row.category_id);
      if (!cat && !isDedicatedSetMedia) continue;

      const { data: pubData } = supabase.storage
        .from(STORAGE_BUCKET_NAME)
        .getPublicUrl(row.storage_path);

      publishedImageById.set(row.id, {
        id: row.id,
        categoryId: row.category_id,
        categoryName: isDedicatedSetMedia ? "Custom Sets" : cat!.name,
        categorySlug: isDedicatedSetMedia ? "custom-sets" : cat!.slug,
        designName: row.design_name,
        description: row.description ?? "",
        altText: row.alt_text,
        imageUrl: pubData.publicUrl,
        isPrimary: row.is_primary,
        sortOrder: row.sort_order,
      });
    }

    const { sets, unavailable } = await fetchPublishedSetsWithMap(
      supabase,
      publishedImageById,
      normalizedSlug,
    );

    if (unavailable) {
      return { set: null, unavailable: true };
    }

    return {
      set: sets[0] ?? null,
      unavailable: false,
    };
  } catch {
    return { set: null, unavailable: true };
  }
}
