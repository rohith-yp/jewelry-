import crypto from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseServerClient } from "./supabase";
import { requireAdminSession } from "./auth";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  CATEGORY_EDITORIAL_FALLBACKS,
  MAX_IMAGE_FILE_SIZE_BYTES,
  STORAGE_BUCKET_NAME,
  type AdminGalleryResponse,
  type AllowedImageMimeType,
  type CreateSignedUploadInput,
  type DeleteResult,
  type FinalizeImageReplaceInput,
  type FinalizeImageUploadInput,
  type ImageSetReferencesResult,
  type MutationResult,
  type SetImageRecentVisibilityInput,
  type SignedUploadTicket,
  type StudioCategory,
  type StudioPhotograph,
  type TogglePublishInput,
  type UpdateImageMetadataInput,
  type UpdateImageSetMembershipsInput,
  type UpdateImageSetMembershipsResult,
} from "../image-management";

function assertServerContext(): void {
  if (typeof window !== "undefined") {
    throw new Error(
      "Security Violation: Supabase image operations must only execute on the server.",
    );
  }
}

interface RawCategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface RawImageRow {
  id: string;
  category_id: string;
  design_name: string;
  description: string | null;
  storage_path: string;
  alt_text: string | null;
  is_primary: boolean;
  is_published: boolean;
  sort_order: number;
  hide_from_recent?: boolean | null;
  recent_activity_hidden_at?: string | null;
  created_at: string;
  updated_at: string;
}

const IMAGE_SELECT_COLS =
  "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order, hide_from_recent, recent_activity_hidden_at, created_at, updated_at" as const;
const IMAGE_SELECT_LEGACY_COLS =
  "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order, created_at, updated_at" as const;

const RECENT_COLUMNS_REPROBE_INTERVAL_MS = 5_000;

let cachedRecentColumnsStatus: "available" | "missing" | null = null;
let lastRecentColumnsProbeMs = 0;
let hasLoggedMissingRecentColumns = false;

function isMissingRecentActivityColumnError(
  error: { code?: string | null; message?: string | null } | null | undefined,
): boolean {
  if (!error) return false;
  const msg = (error.message ?? "").toLowerCase();
  const mentionsRecentColumns =
    msg.includes("hide_from_recent") || msg.includes("recent_activity_hidden_at");
  return mentionsRecentColumns;
}

/**
 * Controlled migration-status probe for Recent Activity visibility columns.
 * Caches missing/available state and logs at most once so gallery loads/refreshes
 * do not trigger repeated failing queries or terminal warning spam, while allowing
 * immediate detection once migration 005 is applied.
 */
async function checkRecentActivityColumns(
  supabase: SupabaseClient,
  forceReprobe = false,
): Promise<boolean> {
  if (cachedRecentColumnsStatus === "available" && !forceReprobe) {
    return true;
  }
  const now = Date.now();
  if (
    !forceReprobe &&
    cachedRecentColumnsStatus === "missing" &&
    now - lastRecentColumnsProbeMs < RECENT_COLUMNS_REPROBE_INTERVAL_MS
  ) {
    return false;
  }

  const { error } = await supabase
    .from("jewellery_images")
    .select("hide_from_recent, recent_activity_hidden_at")
    .limit(1);

  if (!error) {
    cachedRecentColumnsStatus = "available";
    hasLoggedMissingRecentColumns = false;
    lastRecentColumnsProbeMs = now;
    return true;
  }

  if (isMissingRecentActivityColumnError(error)) {
    cachedRecentColumnsStatus = "missing";
    lastRecentColumnsProbeMs = now;
    if (!hasLoggedMissingRecentColumns) {
      hasLoggedMissingRecentColumns = true;
      console.info(
        "[supabase-images] Recent activity visibility columns not applied yet; awaiting database migration 005 before Recent Activity hide/restore can run.",
      );
    }
    return false;
  }

  console.error("[supabase-images] Failed to verify gallery schema:", error.message);
  throw new Error("Unable to load photographs right now. Please try again.");
}

const MIME_TO_EXT: Record<AllowedImageMimeType, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

function assertValidStoragePathForCategory(storagePath: string, categorySlug: string): void {
  const escapedSlug = categorySlug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`^${escapedSlug}/[0-9a-f-]{36}\\.(jpg|png|webp)$`, "i");
  if (!pattern.test(storagePath)) {
    console.warn(`[supabase-images] Rejected invalid storagePath "${storagePath}" for category "${categorySlug}".`);
    throw new Error("The selected photograph upload path is invalid. Please try uploading again.");
  }
}

function mapRowToStudioPhotograph(
  supabase: SupabaseClient,
  row: RawImageRow,
  category: RawCategoryRow | undefined,
): StudioPhotograph {
  const { data: publicUrlData } = supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .getPublicUrl(row.storage_path);

  return {
    id: row.id,
    categoryId: row.category_id,
    categoryName: category?.name ?? "Uncategorized",
    categorySlug: category?.slug ?? "uncategorized",
    designName: row.design_name,
    description: row.description ?? "",
    storagePath: row.storage_path,
    altText: row.alt_text,
    imageUrl: publicUrlData.publicUrl,
    isPrimary: row.is_primary,
    isPublished: row.is_published,
    sortOrder: row.sort_order,
    hideFromRecent: Boolean(row.hide_from_recent),
    recentActivityHiddenAt: row.recent_activity_hidden_at ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function getCategoryById(
  supabase: SupabaseClient,
  categoryId: string,
): Promise<RawCategoryRow> {
  assertValidUuid(categoryId, "category");
  const { data, error } = await supabase
    .from("jewellery_categories")
    .select("id, name, slug, description, sort_order, created_at, updated_at")
    .eq("id", categoryId)
    .maybeSingle();

  if (error || !data) {
    throw new Error("Selected jewellery category does not exist.");
  }
  return data as RawCategoryRow;
}

async function getImageById(
  supabase: SupabaseClient,
  imageId: string,
): Promise<RawImageRow> {
  assertValidUuid(imageId, "image");
  const columnsAvailable = await checkRecentActivityColumns(supabase);
  const selectCols = columnsAvailable ? IMAGE_SELECT_COLS : IMAGE_SELECT_LEGACY_COLS;

  let { data, error } = await supabase
    .from("jewellery_images")
    .select(selectCols)
    .eq("id", imageId)
    .maybeSingle();

  if (error && columnsAvailable && isMissingRecentActivityColumnError(error)) {
    cachedRecentColumnsStatus = "missing";
    lastRecentColumnsProbeMs = Date.now();
    ({ data, error } = await supabase
      .from("jewellery_images")
      .select(IMAGE_SELECT_LEGACY_COLS)
      .eq("id", imageId)
      .maybeSingle());
  }

  if (error || !data) {
    throw new Error("Photograph record not found.");
  }

  return data as unknown as RawImageRow;
}

/**
 * Verifies an uploaded object exists in Storage and obeys size and MIME restrictions.
 */
async function verifyUploadedStorageObject(
  supabase: SupabaseClient,
  storagePath: string,
): Promise<void> {
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .info(storagePath);

  if (error || !data) {
    console.error(`[supabase-images] Storage info lookup failed for "${storagePath}":`, error?.message);
    throw new Error("The uploaded photograph could not be verified. Please try again.");
  }

  if (
    typeof data.size !== "number" ||
    data.size < 1 ||
    data.size > MAX_IMAGE_FILE_SIZE_BYTES
  ) {
    console.warn(`[supabase-images] Storage object size out of bounds (${data.size}) for "${storagePath}".`);
    throw new Error("Image file size must be between 1 byte and 10 MB.");
  }

  if (
    data.contentType &&
    !ALLOWED_IMAGE_MIME_TYPES.includes(data.contentType as AllowedImageMimeType)
  ) {
    console.warn(`[supabase-images] Unsupported MIME type "${data.contentType}" for "${storagePath}".`);
    throw new Error("Unsupported image format. Only JPEG, PNG, and WebP are allowed.");
  }
}

/**
 * Removes an object from Storage only if zero database rows still reference its storage_path.
 * Never swallows cleanup failures silently: logs sanitized warning and returns user-facing notice.
 */
async function safeRemoveStorageObject(
  supabase: SupabaseClient,
  storagePath: string,
): Promise<string | null> {
  const { count, error: countError } = await supabase
    .from("jewellery_images")
    .select("id", { count: "exact", head: true })
    .eq("storage_path", storagePath);

  if (countError) {
    console.warn(`[supabase-images] Reference check failed before cleanup for path: ${storagePath}`);
    return "An older image cleanup step was skipped, but your studio gallery remains up to date.";
  }

  if ((count ?? 0) > 0) {
    return null;
  }

  const { error: removeError } = await supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .remove([storagePath]);

  if (removeError) {
    console.warn(`[supabase-images] Storage cleanup failed for orphaned path: ${storagePath}`);
    return "An older image file could not be removed automatically, but your gallery changes were saved.";
  }

  return null;
}

/**
 * Promotes target image to primary within its category.
 * Uses the transactional category-locking PostgreSQL RPC when deployed,
 * falling back cleanly to sequential category-scoped updates if the SQL RPC is not yet installed.
 */
async function promotePrimaryInCategory(
  supabase: SupabaseClient,
  imageId: string,
  categoryId: string,
): Promise<RawImageRow> {
  const { data: rpcData, error: rpcError } = await supabase.rpc(
    "set_primary_jewellery_image",
    { p_image_id: imageId },
  );

  if (!rpcError && rpcData) {
    return rpcData as RawImageRow;
  }

  const rpcMissing =
    rpcError?.code === "PGRST202" ||
    rpcError?.code === "42883" ||
    (rpcError?.message || "").includes("Could not find the function");

  if (!rpcMissing && rpcError) {
    throw new Error("Failed to update primary photograph in category.");
  }

  const now = new Date().toISOString();
  const { error: demoteError } = await supabase
    .from("jewellery_images")
    .update({ is_primary: false, updated_at: now })
    .eq("category_id", categoryId)
    .eq("is_primary", true)
    .neq("id", imageId);

  if (demoteError) {
    throw new Error("Failed to clear previous primary photograph in category.");
  }

  const { data: promoted, error: promoteError } = await supabase
    .from("jewellery_images")
    .update({ is_primary: true, updated_at: now })
    .eq("id", imageId)
    .eq("category_id", categoryId)
    .select(
      "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order, created_at, updated_at",
    )
    .single();

  if (promoteError || !promoted) {
    throw new Error("Failed to promote selected photograph to primary.");
  }

  return promoted as RawImageRow;
}

/**
 * Ensures a category has exactly one published primary photograph whenever it contains
 * published photographs, and zero unpublished primary photographs.
 */
export async function ensureCategoryHasPublishedPrimary(
  supabase: SupabaseClient,
  categoryId: string,
): Promise<void> {
  const { data: catImages, error } = await supabase
    .from("jewellery_images")
    .select("id, storage_path, is_primary, is_published, sort_order, created_at")
    .eq("category_id", categoryId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !catImages) {
    throw new Error("Failed to verify category primary photograph state.");
  }

  // Dedicated set cover rows (`sets/...`) never participate in category primary selection
  const categoryPhotos = catImages.filter(
    (r) => !String(r.storage_path ?? "").startsWith("sets/"),
  );

  // Demote any unpublished image marked primary
  const unpublishedPrimaries = categoryPhotos.filter((r) => r.is_primary && !r.is_published);
  if (unpublishedPrimaries.length > 0) {
    const now = new Date().toISOString();
    await supabase
      .from("jewellery_images")
      .update({ is_primary: false, updated_at: now })
      .in(
        "id",
        unpublishedPrimaries.map((r) => r.id),
      );
  }

  const publishedImages = categoryPhotos.filter((r) => r.is_published);
  if (publishedImages.length === 0) {
    return;
  }

  const activePublishedPrimaries = publishedImages.filter((r) => r.is_primary);
  if (activePublishedPrimaries.length === 1) {
    return;
  }

  // Promote existing primary (first) or fallback to top ordered published image
  const target = activePublishedPrimaries[0] ?? publishedImages[0];
  if (target) {
    await promotePrimaryInCategory(supabase, target.id, categoryId);
  }
}

/**
 * Loads all jewellery categories and images from Supabase for the authenticated admin studio.
 */
export async function listAdminGallery(): Promise<AdminGalleryResponse> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const columnsAvailable = await checkRecentActivityColumns(supabase);
  const selectCols = columnsAvailable ? IMAGE_SELECT_COLS : IMAGE_SELECT_LEGACY_COLS;

  const [categoriesResult, initialImagesResult] = await Promise.all([
    supabase
      .from("jewellery_categories")
      .select("id, name, slug, description, sort_order, created_at, updated_at")
      .order("sort_order", { ascending: true }),
    supabase
      .from("jewellery_images")
      .select(selectCols)
      .order("is_primary", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  let imagesData = initialImagesResult.data;
  let imagesError = initialImagesResult.error;
  let recentMigrationPending = !columnsAvailable;

  if (imagesError && columnsAvailable && isMissingRecentActivityColumnError(imagesError)) {
    cachedRecentColumnsStatus = "missing";
    lastRecentColumnsProbeMs = Date.now();
    recentMigrationPending = true;
    const legacyRes = await supabase
      .from("jewellery_images")
      .select(IMAGE_SELECT_LEGACY_COLS)
      .order("is_primary", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    imagesData = legacyRes.data as typeof imagesData;
    imagesError = legacyRes.error;
  }

  if (categoriesResult.error) {
    console.error("[supabase-images] Failed to load jewellery categories:", categoriesResult.error.message);
    throw new Error("Unable to load jewellery categories. Please try again.");
  }

  if (imagesError) {
    console.error("[supabase-images] Failed to load photographs:", imagesError.message);
    throw new Error("Unable to load photographs. Please try again.");
  }

  const rawCategories = (categoriesResult.data ?? []) as RawCategoryRow[];
  const rawImages = ((imagesData ?? []) as unknown as RawImageRow[]).filter(
    (row) => !row.storage_path.startsWith("sets/"),
  );

  const categoryById = new Map<string, RawCategoryRow>(
    rawCategories.map((cat) => [cat.id, cat]),
  );

  const images: StudioPhotograph[] = rawImages.map((row) =>
    mapRowToStudioPhotograph(supabase, row, categoryById.get(row.category_id)),
  );

  const categories: StudioCategory[] = rawCategories.map((cat) => {
    const categoryImages = images.filter((img) => img.categoryId === cat.id);
    const representative =
      categoryImages.find((img) => img.isPrimary && img.isPublished) ??
      categoryImages.find((img) => img.isPrimary) ??
      categoryImages[0] ??
      null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description:
        cat.description ?? CATEGORY_EDITORIAL_FALLBACKS[cat.slug.toLowerCase()] ?? "",
      sortOrder: cat.sort_order,
      imageCount: categoryImages.length,
      publishedCount: categoryImages.filter((img) => img.isPublished).length,
      representativeImage: representative ? representative.imageUrl : null,
      createdAt: cat.created_at,
      updatedAt: cat.updated_at,
    };
  });

  return {
    categories,
    images,
    recentMigrationPending,
    loadedAt: new Date().toISOString(),
  };
}

/**
 * Generates a short-lived signed upload URL for direct browser-to-Storage upload.
 */
export async function createSignedImageUpload(
  input: CreateSignedUploadInput,
): Promise<SignedUploadTicket> {
  assertServerContext();
  await requireAdminSession();

  const ext = getValidatedMimeExtension(input.mimeType, input.fileSize);
  const supabase = getSupabaseServerClient();
  const category = await getCategoryById(supabase, input.categoryId);

  const storagePath = `${category.slug}/${crypto.randomUUID()}.${ext}`;
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKET_NAME)
    .createSignedUploadUrl(storagePath, { upsert: false });

  if (error || !data?.signedUrl || !data?.path) {
    console.error("[supabase-images] Failed to issue signed upload URL:", error?.message);
    throw new Error("Unable to prepare photograph upload. Please try again.");
  }

  return {
    signedUrl: data.signedUrl,
    storagePath: data.path,
    bucket: STORAGE_BUCKET_NAME,
  };
}

/**
 * Verifies the uploaded Storage object and inserts its metadata row into jewellery_images.
 * Automatically cleans up the Storage object if database insertion fails.
 */
export async function finalizeImageUpload(
  input: FinalizeImageUploadInput,
): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  const designName = input.designName.trim();
  if (!designName || designName.length > 200) {
    throw new Error("Design name is required (maximum 200 characters).");
  }

  const description = input.description.trim();
  const altText = input.altText.trim() || designName;
  const sortOrder = Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0;
  const isPublished = Boolean(input.isPublished);
  const requestedPrimary = isPublished && Boolean(input.isPrimary);

  const supabase = getSupabaseServerClient();
  const category = await getCategoryById(supabase, input.categoryId);
  assertValidStoragePathForCategory(input.storagePath, category.slug);

  // Verify binary object exists & meets constraints in Storage
  try {
    await verifyUploadedStorageObject(supabase, input.storagePath);
  } catch (err) {
    await safeRemoveStorageObject(supabase, input.storagePath);
    throw err;
  }

  // Insert with is_primary = false first to avoid primary index conflicts
  const { data: inserted, error: insertError } = await supabase
    .from("jewellery_images")
    .insert({
      category_id: category.id,
      design_name: designName,
      description: description || null,
      storage_path: input.storagePath,
      alt_text: altText,
      is_primary: false,
      is_published: isPublished,
      sort_order: sortOrder,
    })
    .select(
      "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order, created_at, updated_at",
    )
    .single();

  if (insertError || !inserted) {
    console.error("[supabase-images] Failed to save photograph metadata:", insertError?.message);
    await safeRemoveStorageObject(supabase, input.storagePath);
    throw new Error("The photograph could not be saved. Please try again.");
  }

  let finalRow = inserted as RawImageRow;
  try {
    if (requestedPrimary) {
      finalRow = await promotePrimaryInCategory(supabase, finalRow.id, category.id);
    } else {
      await ensureCategoryHasPublishedPrimary(supabase, category.id);
      finalRow = await getImageById(supabase, finalRow.id);
    }
  } catch {
    // Roll back partial DB row and Storage object if primary reconciliation fails
    await supabase.from("jewellery_images").delete().eq("id", finalRow.id);
    await safeRemoveStorageObject(supabase, input.storagePath);
    throw new Error("Failed to finalize primary photograph assignment.");
  }

  return {
    item: mapRowToStudioPhotograph(supabase, finalRow, category),
    cleanupWarning: null,
  };
}

/**
 * Updates photograph metadata (design name, category, description, alt text, sort order, publish status)
 * while maintaining the category primary-image invariant across category changes and unpublish actions.
 */
export async function updateImageMetadata(
  input: UpdateImageMetadataInput,
): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  const designName = input.designName.trim();
  if (!designName || designName.length > 200) {
    throw new Error("Design name is required (maximum 200 characters).");
  }

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, input.id);
  const targetCategory = await getCategoryById(supabase, input.categoryId);

  const categoryChanged = existing.category_id !== targetCategory.id;
  const isPublished = Boolean(input.isPublished);
  const clearPrimary = categoryChanged || !isPublished;

  const { data: updated, error: updateError } = await supabase
    .from("jewellery_images")
    .update({
      category_id: targetCategory.id,
      design_name: designName,
      description: input.description.trim() || null,
      alt_text: input.altText.trim() || designName,
      sort_order: Number.isFinite(input.sortOrder) ? Math.trunc(input.sortOrder) : 0,
      is_published: isPublished,
      ...(clearPrimary ? { is_primary: false } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", existing.id)
    .select(
      "id, category_id, design_name, description, storage_path, alt_text, is_primary, is_published, sort_order, created_at, updated_at",
    )
    .single();

  if (updateError || !updated) {
    throw new Error("Failed to update photograph metadata.");
  }

  // Reconcile primary invariants in old category (if moved) and target category
  if (categoryChanged) {
    await ensureCategoryHasPublishedPrimary(supabase, existing.category_id);
  }
  await ensureCategoryHasPublishedPrimary(supabase, targetCategory.id);

  const refreshed = await getImageById(supabase, existing.id);
  return {
    item: mapRowToStudioPhotograph(supabase, refreshed, targetCategory),
    cleanupWarning: null,
  };
}

/**
 * Replaces an existing photograph's binary file via a newly uploaded Storage object.
 * Updates DB first, cleans up the old Storage object only after DB success,
 * and cleans up the new Storage object if DB update fails.
 */
export async function finalizeImageReplace(
  input: FinalizeImageReplaceInput,
): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, input.id);
  const category = await getCategoryById(supabase, existing.category_id);
  assertValidStoragePathForCategory(input.newStoragePath, category.slug);

  try {
    await verifyUploadedStorageObject(supabase, input.newStoragePath);
  } catch (err) {
    await safeRemoveStorageObject(supabase, input.newStoragePath);
    throw err;
  }

  const columnsAvailable = await checkRecentActivityColumns(supabase);
  let updated: RawImageRow | null = null;
  let updateError: { code?: string | null; message?: string | null } | null = null;

  if (columnsAvailable) {
    const res = await supabase
      .from("jewellery_images")
      .update({
        storage_path: input.newStoragePath,
        hide_from_recent: false,
        recent_activity_hidden_at: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .select(IMAGE_SELECT_COLS)
      .single();
    updated = res.data as RawImageRow | null;
    updateError = res.error;
  }

  if (!columnsAvailable || (updateError && isMissingRecentActivityColumnError(updateError))) {
    if (columnsAvailable) {
      cachedRecentColumnsStatus = "missing";
      lastRecentColumnsProbeMs = Date.now();
    }
    const res = await supabase
      .from("jewellery_images")
      .update({
        storage_path: input.newStoragePath,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .select(IMAGE_SELECT_LEGACY_COLS)
      .single();
    updated = res.data as RawImageRow | null;
    updateError = res.error;
  }

  if (updateError || !updated) {
    console.error("[supabase-images] Failed to update photograph file reference:", updateError?.message);
    await safeRemoveStorageObject(supabase, input.newStoragePath);
    throw new Error("The photograph could not be replaced. Your existing image remains unchanged.");
  }

  const cleanupWarning =
    existing.storage_path !== input.newStoragePath
      ? await safeRemoveStorageObject(supabase, existing.storage_path)
      : null;

  return {
    item: mapRowToStudioPhotograph(supabase, updated as RawImageRow, category),
    cleanupWarning,
  };
}

/**
 * Sets a published photograph as the sole primary photograph for its category.
 */
export async function setPrimaryImage(imageId: string): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, imageId);
  if (!existing.is_published) {
    throw new Error("Publish this photograph before setting it as the category primary.");
  }

  const category = await getCategoryById(supabase, existing.category_id);
  const promoted = await promotePrimaryInCategory(supabase, existing.id, category.id);
  const refreshed = await getImageById(supabase, promoted.id);

  return {
    item: mapRowToStudioPhotograph(supabase, refreshed, category),
    cleanupWarning: null,
  };
}

/**
 * Toggles publish status while maintaining the primary-image invariant per category.
 */
export async function togglePublishImage(
  input: TogglePublishInput,
): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, input.id);
  const category = await getCategoryById(supabase, existing.category_id);
  const isPublished = Boolean(input.isPublished);

  const { error: updateError } = await supabase
    .from("jewellery_images")
    .update({
      is_published: isPublished,
      ...(!isPublished ? { is_primary: false } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", existing.id);

  if (updateError) {
    throw new Error("Failed to update photograph publish status.");
  }

  await ensureCategoryHasPublishedPrimary(supabase, category.id);
  const refreshed = await getImageById(supabase, existing.id);

  return {
    item: mapRowToStudioPhotograph(supabase, refreshed, category),
    cleanupWarning: null,
  };
}

async function findImageSetReferences(
  supabase: SupabaseClient,
  imageId: string,
): Promise<ImageSetReferencesResult> {
  const [itemRefsRes, coverRefsRes] = await Promise.all([
    supabase
      .from("jewellery_set_items")
      .select("set_id")
      .eq("image_id", imageId),
    supabase
      .from("jewellery_sets")
      .select("id, name")
      .eq("cover_image_id", imageId),
  ]);

  if (itemRefsRes.error || coverRefsRes.error) {
    // Gracefully degrade if migration 003 has not been applied yet
    return { setIds: [], setNames: [] };
  }

  const setMap = new Map<string, string>();
  for (const row of (coverRefsRes.data ?? []) as Array<{ id: string; name: string }>) {
    setMap.set(row.id, row.name);
  }

  const itemSetIds = Array.from(
    new Set(
      ((itemRefsRes.data ?? []) as Array<{ set_id: string }>)
        .map((r) => r.set_id)
        .filter((id) => !setMap.has(id)),
    ),
  );

  if (itemSetIds.length > 0) {
    const { data: extraSets } = await supabase
      .from("jewellery_sets")
      .select("id, name")
      .in("id", itemSetIds);

    for (const s of (extraSets ?? []) as Array<{ id: string; name: string }>) {
      setMap.set(s.id, s.name);
    }
  }

  return {
    setIds: Array.from(setMap.keys()),
    setNames: Array.from(setMap.values()),
  };
}

/**
 * Admin read: checks whether a photograph is referenced in any Custom Jewellery Sets
 * before permanent deletion is confirmed.
 */
export async function getImageSetReferences(
  imageId: string,
): Promise<ImageSetReferencesResult> {
  assertServerContext();
  await requireAdminSession();
  assertValidUuid(imageId, "image");

  const supabase = getSupabaseServerClient();
  return findImageSetReferences(supabase, imageId);
}

/**
 * Safe Admin mutation: hides or restores a photograph from the "Recently Updated Photographs" panel
 * without deleting the database record, Storage object, category membership, or custom-set references.
 */
/**
 * Safe Admin mutation: hides a photograph from "Recently Updated Photographs" or restores it
 * to its original category & showcase visibility without deleting records, Storage objects,
 * category assignment, publish state, or custom set memberships.
 * Requires migration 005 visibility columns in Supabase — refuses honestly when missing.
 */
export async function setImageRecentVisibility(
  input: SetImageRecentVisibilityInput,
): Promise<MutationResult> {
  assertServerContext();
  await requireAdminSession();

  assertValidUuid(input.id, "image");
  const supabase = getSupabaseServerClient();
  const columnsAvailable = await checkRecentActivityColumns(supabase, true);

  if (!columnsAvailable) {
    throw new Error(
      "Recent activity visibility controls require the studio gallery visibility update before removing or restoring photographs.",
    );
  }

  const existing = await getImageById(supabase, input.id);
  const category = await getCategoryById(supabase, existing.category_id);

  const hide = Boolean(input.hide);
  const hiddenAt = hide ? new Date().toISOString() : null;

  const { data: updated, error } = await supabase
    .from("jewellery_images")
    .update({
      hide_from_recent: hide,
      recent_activity_hidden_at: hiddenAt,
    })
    .eq("id", existing.id)
    .select(IMAGE_SELECT_COLS)
    .single();

  if (error || !updated) {
    if (isMissingRecentActivityColumnError(error)) {
      cachedRecentColumnsStatus = "missing";
      lastRecentColumnsProbeMs = Date.now();
      throw new Error(
        "Recent activity visibility controls require the studio gallery visibility update before removing or restoring photographs.",
      );
    }
    console.error("[supabase-images] Failed to update recent activity visibility:", error?.message);
    throw new Error("The photograph could not be updated. Please try again.");
  }

  // When restoring to original category, reconcile category primary state if needed
  // without altering existing primary assignment, publish status, metadata, or set links.
  if (!hide) {
    await ensureCategoryHasPublishedPrimary(supabase, existing.category_id);
  }

  const refreshed = await getImageById(supabase, existing.id);
  return {
    item: mapRowToStudioPhotograph(supabase, refreshed, category),
    cleanupWarning: null,
  };
}

/**
 * Admin mutation: safely updates Custom Jewellery Set memberships for an existing photograph
 * without creating duplicate image records, altering Storage objects, or touching cover images.
 */
export async function updateImageSetMemberships(
  input: UpdateImageSetMembershipsInput,
): Promise<UpdateImageSetMembershipsResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, input.imageId);

  const requestedSetIds = Array.from(
    new Set(
      (input.setIds ?? [])
        .map((id) => id.trim())
        .filter((id) => id.length > 0),
    ),
  );
  for (const setId of requestedSetIds) {
    assertValidUuid(setId, "custom set");
  }

  if (requestedSetIds.length > 0) {
    const { data: validSets, error: setsError } = await supabase
      .from("jewellery_sets")
      .select("id")
      .in("id", requestedSetIds);

    if (setsError) {
      console.error("[supabase-images] Failed to verify target custom sets:", setsError.message);
      throw new Error("Unable to update custom set memberships right now. Please try again.");
    }

    const validSetIds = new Set(((validSets ?? []) as Array<{ id: string }>).map((row) => row.id));
    if (requestedSetIds.some((id) => !validSetIds.has(id))) {
      throw new Error("One or more selected Custom Jewellery Sets could not be found.");
    }
  }

  const { data: currentRows, error: currentError } = await supabase
    .from("jewellery_set_items")
    .select("set_id")
    .eq("image_id", existing.id);

  if (currentError) {
    console.error("[supabase-images] Failed to read current set memberships:", currentError.message);
    throw new Error("Unable to load custom set memberships right now. Please try again.");
  }

  const currentSetIds = Array.from(
    new Set(((currentRows ?? []) as Array<{ set_id: string }>).map((r) => r.set_id)),
  );
  const currentSetLookup = new Set(currentSetIds);
  const requestedSetLookup = new Set(requestedSetIds);

  const toAdd = requestedSetIds.filter((id) => !currentSetLookup.has(id));
  const toRemove = currentSetIds.filter((id) => !requestedSetLookup.has(id));

  if (toAdd.length > 0) {
    const { data: existingSetItems, error: sortLookupError } = await supabase
      .from("jewellery_set_items")
      .select("set_id, sort_order")
      .in("set_id", toAdd);

    if (sortLookupError) {
      console.error("[supabase-images] Failed to inspect set item ordering:", sortLookupError.message);
      throw new Error("Unable to add photograph to selected Custom Jewellery Sets right now.");
    }

    const maxSortBySet = new Map<string, number>();
    for (const row of (existingSetItems ?? []) as Array<{ set_id: string; sort_order: number }>) {
      const prev = maxSortBySet.get(row.set_id) ?? -1;
      if (typeof row.sort_order === "number" && row.sort_order > prev) {
        maxSortBySet.set(row.set_id, row.sort_order);
      }
    }

    const insertRows = toAdd.map((setId) => ({
      set_id: setId,
      image_id: existing.id,
      sort_order: (maxSortBySet.get(setId) ?? -1) + 1,
    }));

    const { error: insertError } = await supabase.from("jewellery_set_items").insert(insertRows);
    if (insertError) {
      console.error("[supabase-images] Failed to add set memberships:", insertError.message);
      throw new Error("Unable to add photograph to selected Custom Jewellery Sets right now.");
    }
  }

  if (toRemove.length > 0) {
    const { error: removeError } = await supabase
      .from("jewellery_set_items")
      .delete()
      .eq("image_id", existing.id)
      .in("set_id", toRemove);

    if (removeError) {
      console.error("[supabase-images] Failed to remove set memberships:", removeError.message);
      throw new Error("Unable to remove photograph from unselected Custom Jewellery Sets right now.");
    }
  }

  const touchedSetIds = Array.from(new Set([...toAdd, ...toRemove]));
  if (touchedSetIds.length > 0) {
    await supabase
      .from("jewellery_sets")
      .update({ updated_at: new Date().toISOString() })
      .in("id", touchedSetIds);
  }

  return {
    imageId: existing.id,
    setIds: requestedSetIds,
    addedCount: toAdd.length,
    removedCount: toRemove.length,
  };
}

/**
 * Deletes a photograph record from the database first, cleaning Custom Jewellery Set
 * memberships and cover references safely, reconciles category primary status,
 * then removes the Storage object only after database deletion succeeds.
 */
export async function deleteImageRecord(imageId: string): Promise<DeleteResult> {
  assertServerContext();
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const existing = await getImageById(supabase, imageId);

  // 1. Safely update any custom sets whose cover_image_id references this photograph
  const { data: coverSets, error: coverLookupError } = await supabase
    .from("jewellery_sets")
    .select("id")
    .eq("cover_image_id", existing.id);

  if (!coverLookupError && coverSets && coverSets.length > 0) {
    for (const setRow of coverSets as Array<{ id: string }>) {
      const { data: fallbackItems } = await supabase
        .from("jewellery_set_items")
        .select("image_id")
        .eq("set_id", setRow.id)
        .neq("image_id", existing.id)
        .order("sort_order", { ascending: true })
        .limit(1);

      const fallbackCoverId =
        fallbackItems && fallbackItems.length > 0
          ? ((fallbackItems[0] as { image_id: string }).image_id ?? null)
          : null;

      const { error: clearCoverError } = await supabase
        .from("jewellery_sets")
        .update({
          cover_image_id: fallbackCoverId,
          updated_at: new Date().toISOString(),
        })
        .eq("id", setRow.id);

      if (clearCoverError) {
        console.error("[supabase-images] Failed to reassign custom set cover before deletion:", clearCoverError.message);
        throw new Error("Unable to delete the photograph right now. Please try again.");
      }
    }
  }

  // 2. Remove custom set item join rows referencing this photograph (ON DELETE RESTRICT)
  const { error: unlinkError } = await supabase
    .from("jewellery_set_items")
    .delete()
    .eq("image_id", existing.id);

  if (unlinkError) {
    console.error("[supabase-images] Failed to unlink custom set items before deletion:", unlinkError.message);
    throw new Error("Unable to delete the photograph right now. Please try again.");
  }

  // 3. Delete the photograph record
  const { error: deleteError } = await supabase
    .from("jewellery_images")
    .delete()
    .eq("id", existing.id);

  if (deleteError) {
    console.error("[supabase-images] Failed to delete photograph record:", deleteError.message);
    throw new Error("Unable to delete the photograph right now. Please try again.");
  }

  // 4. Reconcile category showcase primary and remove Storage object ONLY if no other row shares it
  await ensureCategoryHasPublishedPrimary(supabase, existing.category_id);
  const { data: remainingStorageRefs, error: storageRefError } = await supabase
    .from("jewellery_images")
    .select("id")
    .eq("storage_path", existing.storage_path)
    .limit(1);

  const isSharedStoragePath =
    Boolean(storageRefError) || (remainingStorageRefs && remainingStorageRefs.length > 0);
  const cleanupWarning = isSharedStoragePath
    ? null
    : await safeRemoveStorageObject(supabase, existing.storage_path);

  return {
    deletedId: existing.id,
    cleanupWarning,
  };
}
