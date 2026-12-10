import { createServerFn } from "@tanstack/react-start";
import { productsData, type Product } from "../components/jewellery-site";
import { requireAdminSession } from "./server/auth";

export interface AdminProductListResult {
  products: Product[];
  totalCount: number;
  categories: string[];
}

/**
 * RPC Server Function: List Products for Admin
 * Safely returns all authentic products requiring a valid admin session.
 */
export const adminListProductsFn = createServerFn({ method: "GET" })
  .handler(async (): Promise<AdminProductListResult> => {
    await requireAdminSession();
    const categories = Array.from(new Set(productsData.map((p) => p.category)));
    return {
      products: productsData,
      totalCount: productsData.length,
      categories,
    };
  });
