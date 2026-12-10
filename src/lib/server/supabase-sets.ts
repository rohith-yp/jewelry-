import crypto from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseServerClient } from "./supabase";
import { requireAdminSession } from "./auth";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_FILE_SIZE_BYTES,
  STORAGE_BUCKET_NAME,
  slugifySetName,
  type AdminSetsResponse,
  type AllowedImageMimeType,
  type CreateSetUploadTicketInput,
  type SaveDirectJewellerySetInput,
  type SaveJewellerySetInput,
  type SetDeleteResult,
  type SetMutationResult,
  type SignedUploadTicket,
  type StudioJewellerySet,
  type StudioSetItem,
  type ToggleSetPublishInput,
  type UpdateJewellerySetInput,
} from "../image-management";

function assertServerContext(): void {
  if (typeof window !== "undefined") {
    throw new Error(
      "Security Violation: Supabase jewellery set operations must only execute on the server.",
    );
  }
}

interface RawSetRow {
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
  created_at: string;
  updated_at: string;
}

interface RawSetItemRow {
  id: string;
  set_id: string;
  image_id: string;
  sort_order: number;
  created_at: string;
}

interface RawImageLookupRow {
  id: string;
  category_id: string;
  design_name: string;
  description: string | null;
  storage_path: string;
  alt_text: string | null;
  is_published: boolean;
}

interface RawCategoryLookupRow {
  id: string;
  name: string;
  slug: string;
}

const MIME_TO_EXT: Record<AllowedImageMimeType, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SET_MEDIA_PATH_RE = /^sets\/(?:(?:covers|items)\/)?[0-9a-f-]{36}\.(jpg|png|webp)$/i;

function assertValidUuid(value: string, label: string): void {
  if (!UUID_RE.test(value)) {
    throw new Error(`Invalid ${label} identifier.`);
  }
}

function getValidatedMimeExtension(mimeType: string, fileSize: number): string {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(mimeType as AllowedImageMimeType)) {
    throw new Error("Unsupported image format. Only JPEG, PNG, and WebP are allowed.");
  }
  if (!Number.isFinite(fileSize) || fileSize < 1 || fileSize > MAX_IMAGE_FILE_SIZE_BYTES) {
    throw new Error("Image file size must be between 1 byte and 10 MB.");
  }
  return MIME_TO_EXT[mimeType as AllowedImageMimeType];
}

function assertValidSetMediaStoragePath(storagePath: string, label = "set photograph"): void {
  if (!SET_MEDIA_PATH_RE.test(storagePath)) {
    console.warn(`[supabase-sets] Invalid storage path "${storagePath}" for ${label}.`);
    throw new Error("The uploaded photograph path is invalid. Please try uploading again.");
  }
}

export function isMissingSetsSchemaError(
  error: { code?: string | null; message?: string | null } | null | undefined,
): boolean {
  if (!error) return false;
  if (error.code === "PGRST205" || error.code === "42P01") return true;
  const msg = (error.message ?? "").toLowerCase();
  return (
    msg.includes("jewellery_sets") &&
    (msg.includes("does not exist") || msg.includes("could not find the table"))
  );
}

export function isMissingSetsMetadataColumnsError(
  error: { code?: string | null; message?: string | null } | null | undefined,
): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "PGRST204") return true;
  const msg = (error.message ?? "").toLowerCase();
  return (
    msg.includes("collection_label") ||
    msg.includes("material_purity") ||
    msg.includes("short_description")
  );
}

function getStoragePublicUrl(supabase: SupabaseClient, storagePath: string): string {
  const { data } = supabase.storage.from(STORAGE_BUCKET_NAME).getPublicUrl(storagePath);
  return data.publicUrl;
}

async function verifyUploadedStorageObject(
  supabase: SupabaseClient,
  storagePath: string,
): Promise<void> {
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .info(storagePath);

  if (error || !data) {
    console.error(`[supabase-sets] Storage info failed for "${storagePath}":`, error?.message);
    throw new Error("The uploaded photograph could not be verified. Please try again.");
  }

  if (
    typeof data.size !== "number" ||
    data.size < 1 ||
    data.size > MAX_IMAGE_FILE_SIZE_BYTES
  ) {
    console.warn(`[supabase-sets] Upload size invalid (${data.size}) for "${storagePath}".`);
    throw new Error("Image file size must be between 1 byte and 10 MB.");
  }

  if (
    data.contentType &&
    !ALLOWED_IMAGE_MIME_TYPES.includes(data.contentType as AllowedImageMimeType)
  ) {
    console.warn(`[supabase-sets] Unsupported MIME type "${data.contentType}" for "${storagePath}".`);
    throw new Error("Unsupported image format. Only JPEG, PNG, and WebP are allowed.");
  }
}

async function safeRemoveStorageObjectIfUnreferenced(
  supabase: SupabaseClient,
  storagePath: string,
): Promise<void> {
  if (!storagePath) return;
  const { count, error } = await supabase
    .from("jewellery_images")
    .select("id", { count: "exact", head: true })
    .eq("storage_path", storagePath);

  if (error || (count ?? 0) > 0) {
    return;
  }

  await supabase.storage.from(STORAGE_BUCKET_NAME).remove([storagePath]);
}

async function safeCleanupDedicatedSetImage(
  supabase: SupabaseClient,
  imageId: string | null | undefined,
): Promise<void> {
  if (!imageId) return;

  const { data: imgRow, error: imgErr } = await supabase
    .from("jewellery_images")
    .select("id, storage_path")
    .eq("id", imageId)
    .maybeSingle();

  if (imgErr || !imgRow || !String(imgRow.storage_path ?? "").startsWith("sets/")) {
    // Never delete shared category photographs
    return;
  }

  const [{ count: setRefCount }, { count: itemRefCount }] = await Promise.all([
    supabase
      .from("jewellery_sets")
      .select("id", { count: "exact", head: true })
      .eq("cover_image_id", imageId),
    supabase
      .from("jewellery_set_items")
      .select("id", { count: "exact", head: true })
      .eq("image_id", imageId),
  ]);

  if ((setRefCount ?? 0) > 0 || (itemRefCount ?? 0) > 0) {
    return;
  }

  const { error: delErr } = await supabase
    .from("jewellery_images")
    .delete()
    .eq("id", imageId);

  if (!delErr) {
    await safeRemoveStorageObjectIfUnreferenced(supabase, imgRow.storage_path);
  }
}

function normalizeAndValidateItemIds(rawIds: string[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const raw of rawIds) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    assertValidUuid(trimmed, "jewellery image");
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      ordered.push(trimmed);
    }
  }
  return ordered;
}

async function verifyImageIdsExist(
  supabase: SupabaseClient,
  imageIds: string[],
): Promise<Map<string, RawImageLookupRow>> {
  if (imageIds.length === 0) {
    return new Map();
  }

  const { data, error } = await supabase
    .from("jewellery_images")
    .select("id, category_id, design_name, description, storage_path, alt_text, is_published")
    .in("id", imageIds);

  if (error) {
    throw new Error("Failed to verify selected jewellery photographs.");
  }

  const rows = (data ?? []) as RawImageLookupRow[];
  const byId = new Map<string, RawImageLookupRow>(rows.map((r) => [r.id, r]));

  for (const id of imageIds) {
    if (!byId.has(id)) {
      throw new Error("One or more selected jewellery photographs no longer exist.");
    }
  }

  return byId;
}

async function resolveUniqueSetSlug(
  supabase: SupabaseClient,
  requestedName: string,
  requestedSlug: string | undefined,
  excludeSetId?: string,
): Promise<string> {
  const explicit = requestedSlug?.trim();
  if (explicit) {
    const normalized = explicit.toLowerCase();
    if (!SLUG_RE.test(normalized)) {
      throw new Error(
        "Set slug must contain only lowercase letters, numbers, and hyphens.",
      );
    }
    const { data, error } = await supabase
      .from("jewellery_sets")
      .select("id")
      .eq("slug", normalized)
      .maybeSingle();

    if (error && !isMissingSetsSchemaError(error)) {
      throw new Error("Failed to validate set URL slug.");
    }
    if (data && data.id !== excludeSetId) {
      throw new Error(`A jewellery set with slug "${normalized}" already exists.`);
    }
    return normalized;
  }

  const base = slugifySetName(requestedName);
  const { data: existingSlugs, error } = await supabase
    .from("jewellery_sets")
    .select("id, slug")
    .ilike("slug", `${base}%`);

  if (error) {
    if (isMissingSetsSchemaError(error)) {
      console.warn("[supabase-sets] Custom sets tables not present yet (migration 003).");
      throw new Error("Custom Jewellery Sets are temporarily unavailable.");
    }
    console.error("[supabase-sets] Failed checking existing set slugs:", error.message);
    throw new Error("Unable to save this Custom Jewellery Set right now. Please try again.");
  }

  const taken = new Set(
    (existingSlugs ?? [])
      .filter((row: { id: string; slug: string }) => row.id !== excludeSetId)
      .map((row: { id: string; slug: string }) => row.slug.toLowerCase()),
  );

  if (!taken.has(base)) {
    return base;
  }

  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) {
    suffix += 1;
  }
  return `${base}-${suffix}`;
}

async function hydrateAdminSets(
  supabase: SupabaseClient,
  rawSets: RawSetRow[],
): Promise<StudioJewellerySet[]> {
  if (rawSets.length === 0) {
    return [];
  }

  const setIds = rawSets.map((s) => s.id);
  const { data: itemsData, error: itemsError } = await supabase
    .from("jewellery_set_items")
    .select("id, set_id, image_id, sort_order, created_at")
    .in("set_id", setIds)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (itemsError) {
    throw new Error("Unable to load jewellery set design assignments.");
  }

  const rawItems = (itemsData ?? []) as RawSetItemRow[];

  const allImageIds = new Set<string>();
  for (const s of rawSets) {
    if (s.cover_image_id) allImageIds.add(s.cover_image_id);
  }
  for (const item of rawItems) {
    allImageIds.add(item.image_id);
  }

  let imageById = new Map<string, RawImageLookupRow>();
  let categoryById = new Map<string, RawCategoryLookupRow>();

  if (allImageIds.size > 0) {
    const [imagesResult, categoriesResult] = await Promise.all([
      supabase
        .from("jewellery_images")
        .select("id, category_id, design_name, description, storage_path, alt_text, is_published")
        .in("id", Array.from(allImageIds)),
      supabase.from("jewellery_categories").select("id, name, slug"),
    ]);

    if (imagesResult.error || categoriesResult.error) {
      throw new Error("Unable to load jewellery photograph details for sets.");
    }

    imageById = new Map(
      ((imagesResult.data ?? []) as RawImageLookupRow[]).map((img) => [img.id, img]),
    );
    categoryById = new Map(
      ((categoriesResult.data ?? []) as RawCategoryLookupRow[]).map((cat) => [cat.id, cat]),
    );
  }

  return rawSets.map((setRow) => {
    const setItems: StudioSetItem[] = [];
    for (const joinRow of rawItems) {
      if (joinRow.set_id !== setRow.id) continue;
      const img = imageById.get(joinRow.image_id);
      if (!img) continue;
      const isDedicatedSetMedia = String(img.storage_path ?? "").startsWith("sets/");
      const cat = categoryById.get(img.category_id);

      setItems.push({
        id: joinRow.id,
        setId: joinRow.set_id,
        imageId: joinRow.image_id,
        sortOrder: joinRow.sort_order,
        createdAt: joinRow.created_at,
        designName: img.design_name,
        description: img.description ?? "",
        altText: img.alt_text,
        imageUrl: getStoragePublicUrl(supabase, img.storage_path),
        isPublished: img.is_published,
        categoryId: img.category_id,
        categoryName: isDedicatedSetMedia ? "Custom Sets" : cat?.name ?? "Uncategorized",
        categorySlug: isDedicatedSetMedia ? "custom-sets" : cat?.slug ?? "uncategorized",
      });
    }

    const coverRow = setRow.cover_image_id ? imageById.get(setRow.cover_image_id) : undefined;
    const coverImageUrl = coverRow
      ? getStoragePublicUrl(supabase, coverRow.storage_path)
      : setItems[0]?.imageUrl ?? null;

    return {
      id: setRow.id,
      name: setRow.name,
      slug: setRow.slug,
      collectionLabel: (setRow.collection_label ?? "").trim(),
      materialPurity: (setRow.material_purity ?? "").trim(),
      shortDescription: (setRow.short_description ?? "").trim(),
      description: setRow.description ?? "",
      coverImageId: setRow.cover_image_id,
      coverImageUrl,
      isPublished: setRow.is_published,
      sortOrder: setRow.sort_order,
      createdAt: setRow.created_at,
      updatedAt: setRow.updated_at,
      items: setItems,
    };
  });
}

async function getHydratedSetById(
  supabase: SupabaseClient,
  setId: string,
): Promise<StudioJewellerySet> {
  assertValidUuid(setId, "jewellery set");
  let { data, error } = await supabase
    .from("jewellery_sets")
    .select(
      "id, name, slug, collection_label, material_purity, short_description, description, cover_image_id, is_published, sort_order, created_at, updated_at",
    )
    .eq("id", setId)
    .maybeSingle();

  if (error && isMissingSetsMetadataColumnsError(error)) {
    ({ data, error } = await supabase
      .from("jewellery_sets")
      .select(
        "id, name, slug, description, cover_image_id, is_published, sort_order, created_at, updated_at",
      )
      .eq("id", setId)
      .maybeSingle());
  }

  if (error) {
    if (isMissingSetsSchemaError(error)) {
      throw new Error(
        "Custom Jewellery Sets tables are not installed yet. Please apply migration 003_custom_jewellery_sets.sql first.",
      );
    }
    throw new Error("Failed to load jewellery set.");
  }

  if (!data) {
    throw new Error("Jewellery set not found.");
  }

  const hydrated = await hydrateAdminSets(supabase, [data as RawSetRow]);
  if (!hydrated[0]) {
    throw new Error("Jewellery set not found.");
  }
  return hydrated[0];
}

async function syncSetItems(
  supabase: SupabaseClient,
  setId: string,
  orderedImageIds: string[],
): Promise<void> {
  const { data: existingRows, error: existingErr } = await supabase
    .from("jewellery_set_items")
    .select("id, image_id")
    .eq("set_id", setId);

  if (existingErr) {
    throw new Error("Failed to read existing jewellery set items.");
  }

  const keepSet = new Set(orderedImageIds);
  const toDeleteIds = (existingRows ?? [])
    .filter((row: { id: string; image_id: string }) => !keepSet.has(row.image_id))
    .map((row: { id: string; image_id: string }) => row.id);

  if (toDeleteIds.length > 0) {
    const { error: deleteErr } = await supabase
      .from("jewellery_set_items")
      .delete()
      .in("id", toDeleteIds);

    if (deleteErr) {
      throw new Error("Failed to remove deselected designs from set.");
    }
  }

  if (orderedImageIds.length > 0) {
    const upsertRows = orderedImageIds.map((imageId, idx) => ({
      set_id: setId,
      image_id: imageId,
      sort_order: idx,
    }));

    const { error: upsertErr } = await supabase
      .from("jewellery_set_items")
      .upsert(upsertRows, { onConflict: "set_id,image_id" });

    if (upsertErr) {
      throw new Error("Failed to save ordered jewellery designs for set.");
    }
  }
}

/**
 * Admin-protected signed upload ticket issuer for Custom Jewellery Sets
 * (stores both Main Set Cover photos under `sets/` and individual set photos under `sets/items/`
 * so custom sets stay completely independent from the five existing jewellery categories).
 */
export async function createSetSignedUploadTicket(
  input: CreateSetUploadTicketInput,
): Promise<SignedUploadTicket> {
  assertServerContext();
  await requireAdminSession();

  const ext = getValidatedMimeExtension(input.mimeType, input.fileSize);
  const supabase = getSupabaseServerClient();

  const storagePath =
    input.scope === "cover"
      ? `sets/${crypto.randomUUID()}.${ext}`
      : `sets/items/${crypto.randomUUID()}.${ext}`;

  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .createSignedUploadUrl(storagePath, { upsert: false });

  if (error || !data?.signedUrl || !data?.path) {
    console.error("[supabase-sets] Failed to create signed upload URL:", error?.message);
    throw new Error("Unable to prepare photograph upload. Please try again.");
  }

  return {
    signedUrl: data.signedUrl,
    storagePath: data.path,
    bucket: STORAGE_BUCKET_NAME,
  };
}

/**
 * Cleans up newly uploaded orphaned Storage objects if a multi-file set submission fails mid-upload.
 */
export async function cleanupOrphanSetUploads(storagePaths: string[]): Promise<void> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  for (const p of storagePaths) {
    if (typeof p !== "string" || !p.trim()) continue;
    await safeRemoveStorageObjectIfUnreferenced(supabase, p.trim());
  }
}

/**
 * Admin read: lists all custom jewellery sets (published and unpublished) with ordered items.
 */
export async function listAdminSets(): Promise<AdminSetsResponse> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const initialRes = await supabase
    .from("jewellery_sets")
    .select(
      "id, name, slug, collection_label, material_purity, short_description, description, cover_image_id, is_published, sort_order, created_at, updated_at",
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  let rawRows: RawSetRow[] = (initialRes.data ?? []) as RawSetRow[];
  let error = initialRes.error;

  if (error && isMissingSetsMetadataColumnsError(error)) {
    const legacyRes = await supabase
      .from("jewellery_sets")
      .select(
        "id, name, slug, description, cover_image_id, is_published, sort_order, created_at, updated_at",
      )
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    rawRows = (legacyRes.data ?? []) as RawSetRow[];
    error = legacyRes.error;
  }

  if (error) {
    if (isMissingSetsSchemaError(error)) {
      console.warn("[supabase-sets] Custom sets tables missing during listAdminSets (migration 003).");
      return {
        sets: [],
        migrationPending: true,
        loadedAt: new Date().toISOString(),
      };
    }
    console.error("[supabase-sets] Failed loading custom sets:", error.message);
    throw new Error("Unable to load custom jewellery sets. Please try again.");
  }

  const sets = await hydrateAdminSets(supabase, rawRows);
  return {
    sets,
    migrationPending: false,
    loadedAt: new Date().toISOString(),
  };
}

/**
 * Direct-upload Create & Edit orchestration:
 * - Validates and verifies newly uploaded cover & design photos in Supabase Storage
 * - Persists new/updated `jewellery_images` records
 * - Saves `jewellery_sets` & ordered `jewellery_set_items`
 * - Rolls back newly created records and Storage files if any database write fails
 * - Safely preserves existing shared photographs when removing items from a set
 */
export async function saveDirectJewellerySet(
  input: SaveDirectJewellerySetInput,
): Promise<SetMutationResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const isEditing = Boolean(input.id);
  const uploadedNewPaths: string[] = [];

  if (input.cover.mode === "replace" && input.cover.newStoragePath) {
    uploadedNewPaths.push(input.cover.newStoragePath.trim());
  }
  for (const item of input.items) {
    if (item.newStoragePath) {
      uploadedNewPaths.push(item.newStoragePath.trim());
    }
  }

  const rollbackNewUploads = async (createdImageIds: string[], createdSetId?: string) => {
    if (createdSetId) {
      await supabase.from("jewellery_sets").delete().eq("id", createdSetId);
    }
    if (createdImageIds.length > 0) {
      await supabase.from("jewellery_images").delete().in("id", createdImageIds);
    }
    for (const path of uploadedNewPaths) {
      await safeRemoveStorageObjectIfUnreferenced(supabase, path);
    }
  };

  try {
    const name = input.name.trim();
    if (!name || name.length > 200) {
      throw new Error("Set name is required (maximum 200 characters).");
    }

    const collectionLabel = input.collectionLabel.trim();
    if (collectionLabel.length > 120) {
      throw new Error("Collection label must be 120 characters or fewer.");
    }
    const materialPurity = input.materialPurity.trim();
    if (materialPurity.length > 120) {
      throw new Error("Gold purity / material must be 120 characters or fewer.");
    }
    const shortDescription = input.shortDescription.trim();
    if (shortDescription.length > 400) {
      throw new Error("Short card description must be 400 characters or fewer.");
    }

    if (!Array.isArray(input.items) || input.items.length === 0) {
      throw new Error("Add at least one jewellery photograph to the set.");
    }

    if (input.id) {
      assertValidUuid(input.id, "jewellery set");
    }

    const { data: catRows, error: catErr } = await supabase
      .from("jewellery_categories")
      .select("id, name, slug")
      .order("sort_order", { ascending: true });

    if (catErr || !catRows || catRows.length === 0) {
      throw new Error("Unable to load jewellery categories.");
    }

    const anchorCategoryId = (catRows as RawCategoryLookupRow[])[0]!.id;

    // Validate all item payloads and storage paths up-front
    for (const item of input.items) {
      const designName = item.designName.trim();
      if (!designName || designName.length > 200) {
        throw new Error("Every jewellery photo must have a design name (max 200 chars).");
      }

      if (item.existingImageId) {
        assertValidUuid(item.existingImageId, "existing image");
      } else if (!item.newStoragePath) {
        throw new Error(`Please upload a photograph for "${designName}".`);
      }

      if (item.newStoragePath) {
        assertValidSetMediaStoragePath(item.newStoragePath.trim(), "jewellery set item");
      }
    }

    if (input.cover.mode === "replace") {
      if (!input.cover.newStoragePath) {
        throw new Error("Cover photograph upload path is missing.");
      }
      assertValidSetMediaStoragePath(input.cover.newStoragePath.trim(), "set cover photograph");
    } else if (input.cover.mode === "select_item") {
      const idx = input.cover.selectedItemIndex;
      if (typeof idx !== "number" || !Number.isInteger(idx) || idx < 0 || idx >= input.items.length) {
        throw new Error("Selected cover photograph must match an item inside this set.");
      }
    }

    // Verify every newly uploaded binary exists and satisfies MIME/size limits in Storage
    for (const path of uploadedNewPaths) {
      await verifyUploadedStorageObject(supabase, path);
    }

    let existingSet: StudioJewellerySet | null = null;
    if (input.id) {
      existingSet = await getHydratedSetById(supabase, input.id);
    }

    const createdImageIds: string[] = [];
    const oldPathsToCheckCleanup: string[] = [];
    const finalItemImageIds: string[] = [];

    try {
      // 1. Persist / update each jewellery photo entry
      for (let i = 0; i < input.items.length; i += 1) {
        const entry = input.items[i]!;
        const designName = entry.designName.trim();
        const description = entry.description.trim() || null;

        if (entry.existingImageId) {
          const { data: existingImg, error: findErr } = await supabase
            .from("jewellery_images")
            .select("id, design_name, description, storage_path")
            .eq("id", entry.existingImageId)
            .maybeSingle();

          if (findErr || !existingImg) {
            throw new Error("An existing jewellery photograph in this set was not found.");
          }

          const prevStoragePath = existingImg.storage_path as string;
          const storageChanged = Boolean(entry.newStoragePath);
          const metaChanged =
            existingImg.design_name !== designName ||
            (existingImg.description ?? null) !== description ||
            storageChanged;

          let resolvedItemImageId = existingImg.id as string;

          if (metaChanged) {
            let mustCloneDedicatedRow = !prevStoragePath.startsWith("sets/");
            if (!mustCloneDedicatedRow && storageChanged) {
              const [{ count: otherItemRefs }, { count: otherCoverRefs }] = await Promise.all([
                existingSet
                  ? supabase
                      .from("jewellery_set_items")
                      .select("id", { count: "exact", head: true })
                      .eq("image_id", existingImg.id)
                      .neq("set_id", existingSet.id)
                  : supabase
                      .from("jewellery_set_items")
                      .select("id", { count: "exact", head: true })
                      .eq("image_id", existingImg.id),
                existingSet
                  ? supabase
                      .from("jewellery_sets")
                      .select("id", { count: "exact", head: true })
                      .eq("cover_image_id", existingImg.id)
                      .neq("id", existingSet.id)
                  : supabase
                      .from("jewellery_sets")
                      .select("id", { count: "exact", head: true })
                      .eq("cover_image_id", existingImg.id),
              ]);
              mustCloneDedicatedRow = (otherItemRefs ?? 0) > 0 || (otherCoverRefs ?? 0) > 0;
            }

            if (storageChanged && mustCloneDedicatedRow) {
              const replacementPath = entry.newStoragePath!.trim();
              const { data: clonedImg, error: cloneErr } = await supabase
                .from("jewellery_images")
                .insert({
                  category_id: anchorCategoryId,
                  design_name: designName,
                  description,
                  storage_path: replacementPath,
                  alt_text: designName,
                  is_primary: false,
                  is_published: true,
                  sort_order: i + 1,
                })
                .select("id")
                .single();

              if (cloneErr || !clonedImg) {
                throw new Error(`Failed to save replacement photograph for "${designName}".`);
              }
              resolvedItemImageId = (clonedImg as { id: string }).id;
              createdImageIds.push(resolvedItemImageId);
            } else {
              const { error: updErr } = await supabase
                .from("jewellery_images")
                .update({
                  design_name: designName,
                  description,
                  alt_text: designName,
                  ...(entry.newStoragePath
                    ? { storage_path: entry.newStoragePath.trim() }
                    : {}),
                  updated_at: new Date().toISOString(),
                })
                .eq("id", existingImg.id);

              if (updErr) {
                throw new Error(`Failed to save updates for "${designName}".`);
              }

              if (storageChanged && prevStoragePath !== entry.newStoragePath?.trim()) {
                oldPathsToCheckCleanup.push(prevStoragePath);
              }
            }
          }

          finalItemImageIds.push(resolvedItemImageId);
        } else {
          const storagePath = entry.newStoragePath!.trim();
          const { data: insertedImg, error: insErr } = await supabase
            .from("jewellery_images")
            .insert({
              category_id: anchorCategoryId,
              design_name: designName,
              description,
              storage_path: storagePath,
              alt_text: designName,
              is_primary: false,
              is_published: true,
              sort_order: i + 1,
            })
            .select("id")
            .single();

          if (insErr || !insertedImg) {
            throw new Error(`Failed to save metadata for "${designName}".`);
          }

          const newImgId = (insertedImg as { id: string }).id;
          createdImageIds.push(newImgId);
          finalItemImageIds.push(newImgId);
        }
      }

      // 2. Resolve cover_image_id
      let finalCoverImageId: string | null = existingSet?.coverImageId ?? null;
      const previousCoverIdToCheck: string | null = existingSet?.coverImageId ?? null;

      if (input.cover.mode === "remove") {
        finalCoverImageId = null;
      } else if (input.cover.mode === "select_item") {
        finalCoverImageId = finalItemImageIds[input.cover.selectedItemIndex!] ?? null;
      } else if (input.cover.mode === "replace") {
        const coverStoragePath = input.cover.newStoragePath!.trim();

        const { data: coverImg, error: coverInsErr } = await supabase
          .from("jewellery_images")
          .insert({
            category_id: anchorCategoryId,
            design_name: `${name} — Set Cover`,
            description: input.description.trim() || null,
            storage_path: coverStoragePath,
            alt_text: name,
            is_primary: false,
            is_published: true,
            sort_order: 0,
          })
          .select("id")
          .single();

        if (coverInsErr || !coverImg) {
          throw new Error("Failed to save main set cover photograph.");
        }

        finalCoverImageId = (coverImg as { id: string }).id;
        createdImageIds.push(finalCoverImageId);
      }

      // 3. Create or update jewellery_sets header & join rows
      const slug = await resolveUniqueSetSlug(supabase, name, input.slug, existingSet?.id);
      const sortOrder = Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0;
      const baseSetPayload = {
        name,
        slug,
        description: input.description.trim() || null,
        cover_image_id: finalCoverImageId,
        is_published: Boolean(input.isPublished),
        sort_order: sortOrder,
      };
      const metadataPayload = {
        collection_label: collectionLabel || null,
        material_purity: materialPurity || null,
        short_description: shortDescription || null,
      };
      const hasNonEmptyMetadata = Boolean(collectionLabel || materialPurity || shortDescription);

      let targetSetId: string;
      if (isEditing && existingSet) {
        let { error: setUpdErr } = await supabase
          .from("jewellery_sets")
          .update({
            ...baseSetPayload,
            ...metadataPayload,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingSet.id);

        if (setUpdErr && isMissingSetsMetadataColumnsError(setUpdErr)) {
          if (hasNonEmptyMetadata) {
            console.warn("[supabase-sets] Metadata columns missing on update (migration 004).");
            throw new Error("Additional set details could not be saved right now. Please try again later.");
          }
          ({ error: setUpdErr } = await supabase
            .from("jewellery_sets")
            .update({
              ...baseSetPayload,
              updated_at: new Date().toISOString(),
            })
            .eq("id", existingSet.id));
        }

        if (setUpdErr) {
          throw new Error("Failed to save jewellery set changes.");
        }
        targetSetId = existingSet.id;
      } else {
        let { data: insertedSet, error: setInsErr } = await supabase
          .from("jewellery_sets")
          .insert({
            ...baseSetPayload,
            ...metadataPayload,
          })
          .select("id")
          .single();

        if (setInsErr && isMissingSetsMetadataColumnsError(setInsErr)) {
          if (hasNonEmptyMetadata) {
            console.warn("[supabase-sets] Metadata columns missing on insert (migration 004).");
            throw new Error("Additional set details could not be saved right now. Please try again later.");
          }
          ({ data: insertedSet, error: setInsErr } = await supabase
            .from("jewellery_sets")
            .insert(baseSetPayload)
            .select("id")
            .single());
        }

        if (setInsErr || !insertedSet) {
          if (isMissingSetsSchemaError(setInsErr)) {
            console.warn("[supabase-sets] Custom sets tables missing on insert (migration 003).");
            throw new Error("Custom Jewellery Sets are temporarily unavailable.");
          }
          console.error("[supabase-sets] Failed creating jewellery set:", setInsErr?.message);
          throw new Error("Unable to save the Custom Jewellery Set. Please try again.");
        }
        targetSetId = (insertedSet as { id: string }).id;
      }

      try {
        await syncSetItems(supabase, targetSetId, finalItemImageIds);
      } catch (syncErr) {
        if (!isEditing) {
          await rollbackNewUploads(createdImageIds, targetSetId);
        } else {
          await rollbackNewUploads(createdImageIds);
        }
        throw syncErr;
      }

      // 4. Clean up superseded or unlinked dedicated `sets/` files without touching category photos
      for (const oldPath of oldPathsToCheckCleanup) {
        await safeRemoveStorageObjectIfUnreferenced(supabase, oldPath);
      }
      if (existingSet) {
        const finalSet = new Set(finalItemImageIds);
        for (const prevItem of existingSet.items) {
          if (!finalSet.has(prevItem.imageId)) {
            await safeCleanupDedicatedSetImage(supabase, prevItem.imageId);
          }
        }
      }
      if (
        previousCoverIdToCheck &&
        previousCoverIdToCheck !== finalCoverImageId
      ) {
        await safeCleanupDedicatedSetImage(supabase, previousCoverIdToCheck);
      }

      const saved = await getHydratedSetById(supabase, targetSetId);
      return { set: saved };
    } catch (innerErr) {
      await rollbackNewUploads(createdImageIds);
      throw innerErr;
    }
  } catch (err) {
    for (const path of uploadedNewPaths) {
      await safeRemoveStorageObjectIfUnreferenced(supabase, path);
    }
    throw err;
  }
}

/**
 * Admin mutation: creates a new custom jewellery set and links existing photographs.
 */
export async function createJewellerySet(
  input: SaveJewellerySetInput,
): Promise<SetMutationResult> {
  assertServerContext();
  await requireAdminSession();

  const name = input.name.trim();
  if (!name || name.length > 200) {
    throw new Error("Set name is required (maximum 200 characters).");
  }

  const orderedImageIds = normalizeAndValidateItemIds(input.itemImageIds);
  const resolvedCoverId =
    input.coverImageId && input.coverImageId.trim().length > 0
      ? input.coverImageId.trim()
      : orderedImageIds[0] ?? null;

  if (resolvedCoverId) {
    assertValidUuid(resolvedCoverId, "cover image");
  }

  const supabase = getSupabaseServerClient();
  const idsToVerify = new Set(orderedImageIds);
  if (resolvedCoverId) {
    idsToVerify.add(resolvedCoverId);
  }
  await verifyImageIdsExist(supabase, Array.from(idsToVerify));

  const slug = await resolveUniqueSetSlug(supabase, name, input.slug);
  const sortOrder = Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0;

  const { data: inserted, error: insertError } = await supabase
    .from("jewellery_sets")
    .insert({
      name,
      slug,
      description: input.description.trim() || null,
      cover_image_id: resolvedCoverId,
      is_published: Boolean(input.isPublished),
      sort_order: sortOrder,
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    if (isMissingSetsSchemaError(insertError)) {
      console.warn("[supabase-sets] Custom sets tables missing on createJewellerySet (migration 003).");
      throw new Error("Custom Jewellery Sets are temporarily unavailable.");
    }
    console.error("[supabase-sets] Failed creating set:", insertError?.message);
    throw new Error("Unable to create the Custom Jewellery Set. Please try again.");
  }

  const setId = (inserted as { id: string }).id;
  try {
    await syncSetItems(supabase, setId, orderedImageIds);
  } catch (err) {
    await supabase.from("jewellery_sets").delete().eq("id", setId);
    throw err;
  }

  const set = await getHydratedSetById(supabase, setId);
  return { set };
}

/**
 * Admin mutation: updates an existing custom jewellery set, cover photograph, and ordered items.
 */
export async function updateJewellerySet(
  input: UpdateJewellerySetInput,
): Promise<SetMutationResult> {
  assertServerContext();
  await requireAdminSession();

  assertValidUuid(input.id, "jewellery set");
  const name = input.name.trim();
  if (!name || name.length > 200) {
    throw new Error("Set name is required (maximum 200 characters).");
  }

  const orderedImageIds = normalizeAndValidateItemIds(input.itemImageIds);
  const resolvedCoverId =
    input.coverImageId && input.coverImageId.trim().length > 0
      ? input.coverImageId.trim()
      : orderedImageIds[0] ?? null;

  if (resolvedCoverId) {
    assertValidUuid(resolvedCoverId, "cover image");
  }

  const supabase = getSupabaseServerClient();
  const existing = await getHydratedSetById(supabase, input.id);

  const idsToVerify = new Set(orderedImageIds);
  if (resolvedCoverId) {
    idsToVerify.add(resolvedCoverId);
  }
  await verifyImageIdsExist(supabase, Array.from(idsToVerify));

  const slug = await resolveUniqueSetSlug(supabase, name, input.slug, existing.id);
  const sortOrder = Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0;

  const { error: updateError } = await supabase
    .from("jewellery_sets")
    .update({
      name,
      slug,
      description: input.description.trim() || null,
      cover_image_id: resolvedCoverId,
      is_published: Boolean(input.isPublished),
      sort_order: sortOrder,
      updated_at: new Date().toISOString(),
    })
    .eq("id", existing.id);

  if (updateError) {
    throw new Error("Failed to update custom jewellery set.");
  }

  await syncSetItems(supabase, existing.id, orderedImageIds);

  const set = await getHydratedSetById(supabase, existing.id);
  return { set };
}

/**
 * Admin mutation: publishes or unpublishes a custom jewellery set.
 */
export async function togglePublishJewellerySet(
  input: ToggleSetPublishInput,
): Promise<SetMutationResult> {
  assertServerContext();
  await requireAdminSession();

  assertValidUuid(input.id, "jewellery set");
  const supabase = getSupabaseServerClient();
  const existing = await getHydratedSetById(supabase, input.id);

  const { error } = await supabase
    .from("jewellery_sets")
    .update({
      is_published: Boolean(input.isPublished),
      updated_at: new Date().toISOString(),
    })
    .eq("id", existing.id);

  if (error) {
    throw new Error("Failed to update set publish status.");
  }

  const set = await getHydratedSetById(supabase, existing.id);
  return { set };
}

/**
 * Admin mutation: deletes a custom jewellery set without deleting original category photographs.
 * Cleans up only dedicated `sets/` cover rows if no other set references them.
 */
export async function deleteJewellerySet(setId: string): Promise<SetDeleteResult> {
  assertServerContext();
  await requireAdminSession();

  assertValidUuid(setId, "jewellery set");
  const supabase = getSupabaseServerClient();
  const existing = await getHydratedSetById(supabase, setId);

  const { error } = await supabase
    .from("jewellery_sets")
    .delete()
    .eq("id", existing.id);

  if (error) {
    throw new Error("Failed to delete custom jewellery set.");
  }

  await safeCleanupDedicatedSetImage(supabase, existing.coverImageId);
  for (const item of existing.items) {
    await safeCleanupDedicatedSetImage(supabase, item.imageId);
  }

  return { deletedId: existing.id };
}
