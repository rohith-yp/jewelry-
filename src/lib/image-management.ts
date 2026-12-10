/**
 * Bohra's Jewellery — Studio Image Management Types, Validation & Signed Upload Helper
 *
 * Maps directly to live Supabase tables:
 * - public.jewellery_categories
 * - public.jewellery_images
 * and Storage bucket:
 * - jewellery-images
 */

export const JEWELLERY_CATEGORIES = [
  "Necklaces",
  "Bangles",
  "Rings",
  "Chains",
  "Earrings",
] as const;

export type JewelleryCategory = (typeof JEWELLERY_CATEGORIES)[number];

export const STORAGE_BUCKET_NAME = "jewellery-images";
export const MAX_IMAGE_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number];

export interface StudioCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  imageCount: number;
  publishedCount: number;
  representativeImage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StudioPhotograph {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  designName: string;
  description: string;
  storagePath: string;
  altText: string | null;
  imageUrl: string;
  isPrimary: boolean;
  isPublished: boolean;
  sortOrder: number;
  hideFromRecent: boolean;
  recentActivityHiddenAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminGalleryResponse {
  categories: StudioCategory[];
  images: StudioPhotograph[];
  recentMigrationPending?: boolean;
  loadedAt: string;
}

export interface SignedUploadTicket {
  signedUrl: string;
  storagePath: string;
  bucket: string;
}

export interface CreateSignedUploadInput {
  categoryId: string;
  mimeType: string;
  fileSize: number;
}

export interface FinalizeImageUploadInput {
  categoryId: string;
  storagePath: string;
  designName: string;
  description: string;
  altText: string;
  sortOrder: number;
  isPublished: boolean;
  isPrimary: boolean;
}

export interface UpdateImageMetadataInput {
  id: string;
  categoryId: string;
  designName: string;
  description: string;
  altText: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface FinalizeImageReplaceInput {
  id: string;
  newStoragePath: string;
}

export interface TogglePublishInput {
  id: string;
  isPublished: boolean;
}

export interface SetImageRecentVisibilityInput {
  id: string;
  hide: boolean;
}

export interface ImageSetReferencesResult {
  setIds: string[];
  setNames: string[];
}

export interface UpdateImageSetMembershipsInput {
  imageId: string;
  setIds: string[];
}

export interface UpdateImageSetMembershipsResult {
  imageId: string;
  setIds: string[];
  addedCount: number;
  removedCount: number;
}

export interface MutationResult {
  item: StudioPhotograph;
  cleanupWarning: string | null;
}

export interface DeleteResult {
  deletedId: string;
  cleanupWarning: string | null;
}

export interface PublicShowcaseCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  primaryImageUrl: string | null;
  primaryAltText: string | null;
  publishedCount: number;
}

export interface PublicShowcaseImage {
  id: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  designName: string;
  description: string;
  altText: string | null;
  imageUrl: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface PublicShowcaseResponse {
  categories: PublicShowcaseCategory[];
  images: PublicShowcaseImage[];
  sets?: PublicJewellerySet[];
  unavailable: boolean;
}

// ============================================================================
// CUSTOM JEWELLERY SETS TYPES & HELPERS
// ============================================================================

export interface StudioSetItem {
  id: string;
  setId: string;
  imageId: string;
  sortOrder: number;
  createdAt: string;
  designName: string;
  description: string;
  altText: string | null;
  imageUrl: string;
  isPublished: boolean;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
}

export interface StudioJewellerySet {
  id: string;
  name: string;
  slug: string;
  collectionLabel: string;
  materialPurity: string;
  shortDescription: string;
  description: string;
  coverImageId: string | null;
  coverImageUrl: string | null;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  items: StudioSetItem[];
}

export const SET_MATERIAL_PRESETS = [
  "918 BIS Hallmarked",
  "18K Gold",
  "24K Gold",
  "925 Sterling Silver",
  "Gold Plated",
  "Antique Gold Finish",
] as const;

export interface AdminSetsResponse {
  sets: StudioJewellerySet[];
  migrationPending?: boolean;
  loadedAt: string;
}

export interface CreateSetUploadTicketInput {
  scope: "cover" | "item";
  categoryId?: string | undefined;
  mimeType: string;
  fileSize: number;
}

export interface DirectSetCoverInput {
  mode: "keep" | "remove" | "replace" | "select_item";
  newStoragePath?: string | undefined;
  selectedItemIndex?: number | undefined;
  fallbackCategoryId?: string | undefined;
}

export interface DirectSetItemInput {
  existingImageId?: string | undefined;
  newStoragePath?: string | undefined;
  designName: string;
  description: string;
}

export interface SaveDirectJewellerySetInput {
  id?: string | undefined;
  name: string;
  slug?: string | undefined;
  collectionLabel: string;
  materialPurity: string;
  shortDescription: string;
  description: string;
  isPublished: boolean;
  sortOrder: number;
  cover: DirectSetCoverInput;
  items: DirectSetItemInput[];
}

export interface SaveJewellerySetInput {
  name: string;
  slug?: string | undefined;
  description: string;
  coverImageId: string | null;
  itemImageIds: string[];
  isPublished: boolean;
  sortOrder: number;
}

export interface UpdateJewellerySetInput extends SaveJewellerySetInput {
  id: string;
}

export interface ToggleSetPublishInput {
  id: string;
  isPublished: boolean;
}

export interface SetMutationResult {
  set: StudioJewellerySet;
}

export interface SetDeleteResult {
  deletedId: string;
}

export interface PublicJewellerySetItem {
  id: string;
  setItemId: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  designName: string;
  description: string;
  altText: string | null;
  imageUrl: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface PublicJewellerySet {
  id: string;
  name: string;
  slug: string;
  collectionLabel: string;
  materialPurity: string;
  shortDescription: string;
  description: string;
  coverImageId: string | null;
  coverImageUrl: string | null;
  coverAltText: string | null;
  sortOrder: number;
  publishedDesignCount: number;
  items: PublicJewellerySetItem[];
}

export interface PublicSetsResponse {
  sets: PublicJewellerySet[];
  unavailable: boolean;
}

export interface PublicSetDetailResponse {
  set: PublicJewellerySet | null;
  unavailable: boolean;
}

/**
 * Computes consistent collection totals matching the public storefront:
 * permanent jewellery categories + currently published custom jewellery sets.
 */
export function computeCollectionSummary(
  categories: readonly { id: string }[],
  sets: readonly { isPublished: boolean }[],
): {
  categoriesCount: number;
  publishedSetsCount: number;
  draftSetsCount: number;
  totalCollectionsCount: number;
  totalSetsCount: number;
} {
  const categoriesCount = categories.length;
  const totalSetsCount = sets.length;
  const publishedSetsCount = sets.filter((s) => s.isPublished).length;
  const draftSetsCount = Math.max(0, totalSetsCount - publishedSetsCount);
  return {
    categoriesCount,
    publishedSetsCount,
    draftSetsCount,
    totalCollectionsCount: categoriesCount + publishedSetsCount,
    totalSetsCount,
  };
}

/**
 * Generates a URL-safe slug from a custom jewellery set name.
 */
export function slugifySetName(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "jewellery-set";
}

export const CATEGORY_EDITORIAL_FALLBACKS: Record<string, string> = {
  necklaces: "Heritage Polki, Kundan & 918 BIS Hallmarked gold bridal chokers and royal necklaces.",
  bangles: "Handcrafted traditional Kundan kadas and antique 918 BIS Hallmarked gold temple bangles.",
  rings: "Solitaires, statement Kundan rings and daily wear 918 BIS Hallmarked gold bands.",
  chains: "Antique temple gold chains and classic 18K & 918 BIS Hallmarked daily wear chains.",
  earrings: "Vintage antique jhumkas, Lakshmi temple earrings, and Polki drops.",
};

/**
 * Validates an image File on the client before requesting a signed upload ticket.
 */
export function validateClientImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type as AllowedImageMimeType)) {
    return "Invalid format: Only JPEG, PNG, and WebP photographs are supported.";
  }
  if (file.size <= 0) {
    return "Selected file is empty.";
  }
  if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
    return `File size exceeds 10 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB).`;
  }
  return null;
}

/**
 * Uploads a browser File directly to Supabase Storage using a server-issued signed upload URL.
 * Uses zero Supabase API keys or client SDK credentials in the browser.
 */
export async function uploadFileToSignedStorage(
  ticket: SignedUploadTicket,
  file: File,
): Promise<void> {
  const formData = new FormData();
  formData.append("cacheControl", "3600");
  formData.append("", file);

  const response = await fetch(ticket.signedUrl, {
    method: "PUT",
    headers: {
      "x-upsert": "false",
    },
    body: formData,
  });

  if (!response.ok) {
    let detail = "Direct upload to Storage failed.";
    try {
      const errBody = (await response.json()) as { message?: unknown; error?: unknown };
      if (typeof errBody.message === "string" && errBody.message.trim()) {
        detail = errBody.message;
      }
    } catch {
      // Fallback to default message
    }
    throw new Error(detail);
  }
}
