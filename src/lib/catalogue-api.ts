import { createServerFn } from "@tanstack/react-start";
import { productsData, type Product } from "../components/jewellery-site";
import {
  getPublicSetBySlug,
  getPublicSets,
  getPublicShowcase,
} from "./server/supabase-public";
import type {
  PublicSetDetailResponse,
  PublicSetsResponse,
  PublicShowcaseResponse,
} from "./image-management";

export interface PublicCatalogueResponse {
  products: Product[];
  version: number;
  lastUpdated: string;
  source: "local" | "fallback";
  totalCount: number;
}

/**
 * Public read-only RPC server function to retrieve the static 24-piece jewellery catalogue.
 */
export const getPublicCatalogue = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicCatalogueResponse> => {
    return {
      products: productsData,
      version: 1,
      lastUpdated: "2026-11-28T00:00:00.000Z",
      source: "local",
      totalCount: productsData.length,
    };
  },
);

/**
 * Public read-only RPC server function returning categories, published Supabase photographs,
 * and published custom jewellery sets. Never exposes unpublished rows or server credentials.
 */
export const getPublicShowcaseFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicShowcaseResponse> => {
    return getPublicShowcase();
  },
);

/**
 * Public read-only RPC server function returning published custom jewellery sets.
 */
export const getPublicSetsFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicSetsResponse> => {
    return getPublicSets();
  },
);

/**
 * Public read-only RPC server function returning a single published set by slug.
 */
export const getPublicSetBySlugFn = createServerFn({ method: "GET" })
  .validator((data: unknown): { slug: string } => {
    if (
      typeof data !== "object" ||
      data === null ||
      !("slug" in data) ||
      typeof (data as { slug?: unknown }).slug !== "string"
    ) {
      throw new Error("Invalid set slug.");
    }
    return { slug: (data as { slug: string }).slug };
  })
  .handler(async ({ data }): Promise<PublicSetDetailResponse> => {
    return getPublicSetBySlug(data.slug);
  });
