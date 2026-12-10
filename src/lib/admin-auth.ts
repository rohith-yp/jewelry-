import { createServerFn } from "@tanstack/react-start";
import {
  loginAdmin,
  checkAdminSession,
  logoutAdmin,
  type AdminSessionState,
} from "./server/auth";

export type { AdminSessionState };

/**
 * RPC Server Function: Admin Login
 */
export const adminLoginFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (
      typeof data !== "object" ||
      data === null ||
      !("password" in data) ||
      typeof (data as any).password !== "string"
    ) {
      throw new Error("Invalid request payload.");
    }
    return data as { password: string };
  })
  .handler(async ({ data }) => {
    return loginAdmin(data.password);
  });

/**
 * RPC Server Function: Check Session
 */
export const adminCheckSessionFn = createServerFn({ method: "GET" })
  .handler(async () => {
    return checkAdminSession();
  });

/**
 * RPC Server Function: Logout
 */
export const adminLogoutFn = createServerFn({ method: "POST" })
  .handler(async () => {
    return logoutAdmin();
  });
