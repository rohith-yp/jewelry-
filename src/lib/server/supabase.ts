import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { requireAdminSession } from "./auth";

/**
 * Server-only execution guard.
 * Prevents Supabase service-role client from ever executing in a browser environment.
 */
function assertServerContext(): void {
  if (typeof window !== "undefined") {
    throw new Error("Security Violation: Supabase server client must only be executed on the server.");
  }
}

// In local development, load .env.local if environment variables are not yet loaded
if (typeof process !== "undefined" && typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    try {
      process.loadEnvFile(".env");
    } catch {
      // Ignored if neither file exists
    }
  }
}

let cachedClient: SupabaseClient | null = null;

/**
 * Retrieves the server-only Supabase client initialized with the service-role key.
 * Strictly server-side; credentials are never exposed or passed to the client.
 */
export function getSupabaseServerClient(): SupabaseClient {
  assertServerContext();

  if (cachedClient) {
    return cachedClient;
  }

  const rawSupabaseUrl = process.env["SUPABASE_URL"];
  const supabaseServiceKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

  if (!rawSupabaseUrl || rawSupabaseUrl.trim().length === 0) {
    console.error("[supabase] Configuration Error: SUPABASE_URL is missing or empty.");
    throw new Error("Studio configuration is currently unavailable. Please contact support.");
  }

  let normalizedUrl: string;
  try {
    const parsedUrl = new URL(rawSupabaseUrl.trim());
    if (parsedUrl.protocol !== "https:" || !parsedUrl.hostname) {
      throw new Error("Invalid protocol or hostname.");
    }
    normalizedUrl = parsedUrl.origin;
  } catch {
    console.error("[supabase] Configuration Error: SUPABASE_URL must be a valid HTTPS URL.");
    throw new Error("Studio configuration is currently unavailable. Please contact support.");
  }

  if (!supabaseServiceKey || supabaseServiceKey.trim().length === 0) {
    console.error("[supabase] Configuration Error: SUPABASE_SERVICE_ROLE_KEY is missing or empty.");
    throw new Error("Studio configuration is currently unavailable. Please contact support.");
  }

  cachedClient = createClient(normalizedUrl, supabaseServiceKey.trim(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return cachedClient;
}

export interface SupabaseConnectionTestResult {
  success: boolean;
  configured: boolean;
  categoryCount?: number;
  message: string;
}

/**
 * Admin-protected connection verification.
 * Enforces admin session authentication and queries public.jewellery_categories for up to 5 items.
 * Returns only sanitized summary information; never returns credentials, tokens, or raw provider errors.
 */
export async function testSupabaseConnection(): Promise<SupabaseConnectionTestResult> {
  assertServerContext();
  await requireAdminSession();

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("jewellery_categories")
      .select("id, name, slug")
      .limit(5);

    if (error) {
      console.error("[supabase] Connection test query failed:", error.code, error.message);
      return {
        success: false,
        configured: true,
        message: "Unable to verify studio connection right now.",
      };
    }

    return {
      success: true,
      configured: true,
      categoryCount: Array.isArray(data) ? data.length : 0,
      message: "Connection verified successfully.",
    };
  } catch (err) {
    console.error("[supabase] Connection verification error:", err);
    return {
      success: false,
      configured: false,
      message: "Studio connection could not be established.",
    };
  }
}
