import { createServerFn } from "@tanstack/react-start";
import { testSupabaseConnection, type SupabaseConnectionTestResult } from "./server/supabase";
import {
  createSignedImageUpload,
  deleteImageRecord,
  finalizeImageReplace,
  finalizeImageUpload,
  getImageSetReferences,
  listAdminGallery,
  setImageRecentVisibility,
  setPrimaryImage,
  togglePublishImage,
  updateImageMetadata,
  updateImageSetMemberships,
} from "./server/supabase-images";
import {
  cleanupOrphanSetUploads,
  createJewellerySet,
  createSetSignedUploadTicket,
  deleteJewellerySet,
  listAdminSets,
  saveDirectJewellerySet,
  togglePublishJewellerySet,
  updateJewellerySet,
} from "./server/supabase-sets";
import type {
  AdminGalleryResponse,
  AdminSetsResponse,
  CreateSetUploadTicketInput,
  CreateSignedUploadInput,
  DeleteResult,
  DirectSetCoverInput,
  DirectSetItemInput,
  FinalizeImageReplaceInput,
  FinalizeImageUploadInput,
  ImageSetReferencesResult,
  MutationResult,
  SaveDirectJewellerySetInput,
  SaveJewellerySetInput,
  SetDeleteResult,
  SetImageRecentVisibilityInput,
  SetMutationResult,
  SignedUploadTicket,
  TogglePublishInput,
  ToggleSetPublishInput,
  UpdateImageMetadataInput,
  UpdateImageSetMembershipsInput,
  UpdateImageSetMembershipsResult,
  UpdateJewellerySetInput,
} from "./image-management";

export type { SupabaseConnectionTestResult };

function asRecord(data: unknown): Record<string, unknown> {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("Invalid request payload.");
  }
  return data as Record<string, unknown>;
}

function requireString(obj: Record<string, unknown>, key: string): string {
  const val = obj[key];
  if (typeof val !== "string" || val.trim().length === 0) {
    throw new Error(`Missing or invalid '${key}'.`);
  }
  return val;
}

function optionalString(obj: Record<string, unknown>, key: string): string {
  const val = obj[key];
  if (val === undefined || val === null) return "";
  if (typeof val !== "string") {
    throw new Error(`Invalid '${key}'.`);
  }
  return val;
}

function requireNumber(obj: Record<string, unknown>, key: string): number {
  const val = obj[key];
  if (typeof val !== "number" || !Number.isFinite(val)) {
    throw new Error(`Missing or invalid '${key}'.`);
  }
  return val;
}

function optionalNumber(obj: Record<string, unknown>, key: string, fallback = 0): number {
  const val = obj[key];
  if (val === undefined || val === null) return fallback;
  if (typeof val !== "number" || !Number.isFinite(val)) {
    throw new Error(`Invalid '${key}'.`);
  }
  return val;
}

function requireBoolean(obj: Record<string, unknown>, key: string): boolean {
  const val = obj[key];
  if (typeof val !== "boolean") {
    throw new Error(`Missing or invalid '${key}'.`);
  }
  return val;
}

/**
 * Admin-protected RPC: Test Supabase Connection
 */
export const adminTestSupabaseConnectionFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<SupabaseConnectionTestResult> => {
    return testSupabaseConnection();
  },
);

/**
 * Admin-protected RPC: Load Live Categories & Images
 */
export const adminListGalleryFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdminGalleryResponse> => {
    return listAdminGallery();
  },
);

/**
 * Admin-protected RPC: Request Signed Storage Upload Ticket
 */
export const adminCreateSignedUploadFn = createServerFn({ method: "POST" })
  .validator((data: unknown): CreateSignedUploadInput => {
    const obj = asRecord(data);
    return {
      categoryId: requireString(obj, "categoryId"),
      mimeType: requireString(obj, "mimeType"),
      fileSize: requireNumber(obj, "fileSize"),
    };
  })
  .handler(async ({ data }): Promise<SignedUploadTicket> => {
    return createSignedImageUpload(data);
  });

/**
 * Admin-protected RPC: Verify Storage Object & Insert Metadata Row
 */
export const adminFinalizeImageUploadFn = createServerFn({ method: "POST" })
  .validator((data: unknown): FinalizeImageUploadInput => {
    const obj = asRecord(data);
    return {
      categoryId: requireString(obj, "categoryId"),
      storagePath: requireString(obj, "storagePath"),
      designName: requireString(obj, "designName"),
      description: optionalString(obj, "description"),
      altText: optionalString(obj, "altText"),
      sortOrder: optionalNumber(obj, "sortOrder", 0),
      isPublished: requireBoolean(obj, "isPublished"),
      isPrimary: requireBoolean(obj, "isPrimary"),
    };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return finalizeImageUpload(data);
  });

/**
 * Admin-protected RPC: Edit Photograph Metadata
 */
export const adminUpdateImageFn = createServerFn({ method: "POST" })
  .validator((data: unknown): UpdateImageMetadataInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      categoryId: requireString(obj, "categoryId"),
      designName: requireString(obj, "designName"),
      description: optionalString(obj, "description"),
      altText: optionalString(obj, "altText"),
      sortOrder: optionalNumber(obj, "sortOrder", 0),
      isPublished: requireBoolean(obj, "isPublished"),
    };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return updateImageMetadata(data);
  });

/**
 * Admin-protected RPC: Replace Photograph Binary via New Signed Upload
 */
export const adminFinalizeImageReplaceFn = createServerFn({ method: "POST" })
  .validator((data: unknown): FinalizeImageReplaceInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      newStoragePath: requireString(obj, "newStoragePath"),
    };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return finalizeImageReplace(data);
  });

/**
 * Admin-protected RPC: Set Category Primary Photograph
 */
export const adminSetPrimaryImageFn = createServerFn({ method: "POST" })
  .validator((data: unknown): { id: string } => {
    const obj = asRecord(data);
    return { id: requireString(obj, "id") };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return setPrimaryImage(data.id);
  });

/**
 * Admin-protected RPC: Publish or Unpublish Photograph
 */
export const adminTogglePublishImageFn = createServerFn({ method: "POST" })
  .validator((data: unknown): TogglePublishInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      isPublished: requireBoolean(obj, "isPublished"),
    };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return togglePublishImage(data);
  });

/**
 * Admin-protected RPC: Delete Photograph Record & Cleanup Storage
 */
export const adminDeleteImageFn = createServerFn({ method: "POST" })
  .validator((data: unknown): { id: string } => {
    const obj = asRecord(data);
    return { id: requireString(obj, "id") };
  })
  .handler(async ({ data }): Promise<DeleteResult> => {
    return deleteImageRecord(data.id);
  });

/**
 * Admin-protected RPC: Check whether a photograph is used in any Custom Jewellery Sets
 */
export const adminGetImageSetReferencesFn = createServerFn({ method: "POST" })
  .validator((data: unknown): { id: string } => {
    const obj = asRecord(data);
    return { id: requireString(obj, "id") };
  })
  .handler(async ({ data }): Promise<ImageSetReferencesResult> => {
    return getImageSetReferences(data.id);
  });

/**
 * Admin-protected RPC: Hide or restore a photograph in the "Recently Updated Photographs" panel
 */
export const adminSetImageRecentVisibilityFn = createServerFn({ method: "POST" })
  .validator((data: unknown): SetImageRecentVisibilityInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      hide: requireBoolean(obj, "hide"),
    };
  })
  .handler(async ({ data }): Promise<MutationResult> => {
    return setImageRecentVisibility(data);
  });

/**
 * Admin-protected RPC: Update Custom Jewellery Set memberships for an existing photograph
 */
export const adminUpdateImageSetMembershipsFn = createServerFn({ method: "POST" })
  .validator((data: unknown): UpdateImageSetMembershipsInput => {
    const obj = asRecord(data);
    return {
      imageId: requireString(obj, "imageId"),
      setIds: requireStringArray(obj, "setIds"),
    };
  })
  .handler(async ({ data }): Promise<UpdateImageSetMembershipsResult> => {
    return updateImageSetMemberships(data);
  });

function optionalNullableString(obj: Record<string, unknown>, key: string): string | null {
  const val = obj[key];
  if (val === undefined || val === null || val === "") return null;
  if (typeof val !== "string") {
    throw new Error(`Invalid '${key}'.`);
  }
  return val;
}

function requireStringArray(obj: Record<string, unknown>, key: string): string[] {
  const val = obj[key];
  if (!Array.isArray(val) || !val.every((item) => typeof item === "string")) {
    throw new Error(`Invalid '${key}'.`);
  }
  return val;
}

/**
 * Admin-protected RPC: List Custom Jewellery Sets
 */
export const adminListSetsFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdminSetsResponse> => {
    return listAdminSets();
  },
);

/**
 * Admin-protected RPC: Create Custom Jewellery Set
 */
export const adminCreateSetFn = createServerFn({ method: "POST" })
  .validator((data: unknown): SaveJewellerySetInput => {
    const obj = asRecord(data);
    return {
      name: requireString(obj, "name"),
      slug: optionalString(obj, "slug") || undefined,
      description: optionalString(obj, "description"),
      coverImageId: optionalNullableString(obj, "coverImageId"),
      itemImageIds: requireStringArray(obj, "itemImageIds"),
      isPublished: requireBoolean(obj, "isPublished"),
      sortOrder: optionalNumber(obj, "sortOrder", 0),
    };
  })
  .handler(async ({ data }): Promise<SetMutationResult> => {
    return createJewellerySet(data);
  });

/**
 * Admin-protected RPC: Update Custom Jewellery Set
 */
export const adminUpdateSetFn = createServerFn({ method: "POST" })
  .validator((data: unknown): UpdateJewellerySetInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      name: requireString(obj, "name"),
      slug: optionalString(obj, "slug") || undefined,
      description: optionalString(obj, "description"),
      coverImageId: optionalNullableString(obj, "coverImageId"),
      itemImageIds: requireStringArray(obj, "itemImageIds"),
      isPublished: requireBoolean(obj, "isPublished"),
      sortOrder: optionalNumber(obj, "sortOrder", 0),
    };
  })
  .handler(async ({ data }): Promise<SetMutationResult> => {
    return updateJewellerySet(data);
  });

/**
 * Admin-protected RPC: Publish or Unpublish Custom Jewellery Set
 */
export const adminTogglePublishSetFn = createServerFn({ method: "POST" })
  .validator((data: unknown): ToggleSetPublishInput => {
    const obj = asRecord(data);
    return {
      id: requireString(obj, "id"),
      isPublished: requireBoolean(obj, "isPublished"),
    };
  })
  .handler(async ({ data }): Promise<SetMutationResult> => {
    return togglePublishJewellerySet(data);
  });

/**
 * Admin-protected RPC: Issue Signed Upload Ticket for Set Cover or Set Item Photo
 */
export const adminCreateSetUploadTicketFn = createServerFn({ method: "POST" })
  .validator((data: unknown): CreateSetUploadTicketInput => {
    const obj = asRecord(data);
    const scope = requireString(obj, "scope");
    if (scope !== "cover" && scope !== "item") {
      throw new Error("Invalid upload scope.");
    }
    return {
      scope,
      categoryId: optionalNullableString(obj, "categoryId") ?? undefined,
      mimeType: requireString(obj, "mimeType"),
      fileSize: requireNumber(obj, "fileSize"),
    };
  })
  .handler(async ({ data }): Promise<SignedUploadTicket> => {
    return createSetSignedUploadTicket(data);
  });

/**
 * Admin-protected RPC: Cleanup Unreferenced Orphan Set Uploads if Submission Fails Mid-Way
 */
export const adminCleanupOrphanSetUploadsFn = createServerFn({ method: "POST" })
  .validator((data: unknown): { storagePaths: string[] } => {
    const obj = asRecord(data);
    return { storagePaths: requireStringArray(obj, "storagePaths") };
  })
  .handler(async ({ data }): Promise<{ cleaned: boolean }> => {
    await cleanupOrphanSetUploads(data.storagePaths);
    return { cleaned: true };
  });

/**
 * Admin-protected RPC: Save Direct-Upload Custom Jewellery Set (Create or Edit)
 */
export const adminSaveDirectSetFn = createServerFn({ method: "POST" })
  .validator((data: unknown): SaveDirectJewellerySetInput => {
    const obj = asRecord(data);
    const coverObj = asRecord(obj["cover"]);
    const mode = requireString(coverObj, "mode");
    if (
      mode !== "keep" &&
      mode !== "remove" &&
      mode !== "replace" &&
      mode !== "select_item"
    ) {
      throw new Error("Invalid cover mode.");
    }
    const selectedItemIndexRaw = coverObj["selectedItemIndex"];
    const cover: DirectSetCoverInput = {
      mode,
      newStoragePath: optionalNullableString(coverObj, "newStoragePath") ?? undefined,
      selectedItemIndex:
        typeof selectedItemIndexRaw === "number" && Number.isInteger(selectedItemIndexRaw)
          ? selectedItemIndexRaw
          : undefined,
      fallbackCategoryId: optionalNullableString(coverObj, "fallbackCategoryId") ?? undefined,
    };

    const rawItems = obj["items"];
    if (!Array.isArray(rawItems)) {
      throw new Error("Invalid 'items' array.");
    }
    const items: DirectSetItemInput[] = rawItems.map((raw) => {
      const itemObj = asRecord(raw);
      return {
        existingImageId: optionalNullableString(itemObj, "existingImageId") ?? undefined,
        newStoragePath: optionalNullableString(itemObj, "newStoragePath") ?? undefined,
        designName: requireString(itemObj, "designName"),
        description: optionalString(itemObj, "description"),
      };
    });

    return {
      id: optionalNullableString(obj, "id") ?? undefined,
      name: requireString(obj, "name"),
      slug: optionalString(obj, "slug") || undefined,
      collectionLabel: optionalString(obj, "collectionLabel"),
      materialPurity: optionalString(obj, "materialPurity"),
      shortDescription: optionalString(obj, "shortDescription"),
      description: optionalString(obj, "description"),
      isPublished: requireBoolean(obj, "isPublished"),
      sortOrder: optionalNumber(obj, "sortOrder", 0),
      cover,
      items,
    };
  })
  .handler(async ({ data }): Promise<SetMutationResult> => {
    return saveDirectJewellerySet(data);
  });

/**
 * Admin-protected RPC: Delete Custom Jewellery Set
 */
export const adminDeleteSetFn = createServerFn({ method: "POST" })
  .validator((data: unknown): { id: string } => {
    const obj = asRecord(data);
    return { id: requireString(obj, "id") };
  })
  .handler(async ({ data }): Promise<SetDeleteResult> => {
    return deleteJewellerySet(data.id);
  });
