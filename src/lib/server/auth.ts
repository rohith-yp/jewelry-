import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

/**
 * Server-only execution guard.
 * Prevents authentication internals from ever executing in a browser environment.
 */
function assertServerContext() {
  if (typeof window !== "undefined") {
    throw new Error("Security Violation: Authentication internals must only be executed on the server.");
  }
}

// In local development, load .env.local or .env if present and environment variables are not yet loaded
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

const isProduction = process.env["NODE_ENV"] === "production" || Boolean(process.env["VERCEL"]);

/**
 * Cookie Name:
 * - Uses the '__Secure-' prefix in production HTTPS environments to mandate HTTPS transport.
 * - Falls back to 'bohras_admin_session' in local HTTP development (browsers reject '__Secure-' over plain HTTP).
 */
export const ADMIN_COOKIE_NAME = isProduction ? "__Secure-bohras_admin_session" : "bohras_admin_session";

/**
 * Session Expiration: 24 hours (86,400 seconds)
 */
export const SESSION_MAX_AGE_SECONDS = 86400;

export interface AdminSessionState {
  authenticated: boolean;
  sessionId?: string;
  expiresAt?: number;
}

export class AdminUnauthorizedError extends Error {
  public readonly code = "UNAUTHORIZED";
  constructor(message = "Unauthorized: Admin session required.") {
    super(message);
    this.name = "AdminUnauthorizedError";
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Core server-side session validator.
 * Validates the HMAC signature and expiration of the HTTP-only cookie.
 */
export async function getAdminSession(): Promise<AdminSessionState> {
  assertServerContext();
  const token = getCookie(ADMIN_COOKIE_NAME);
  if (!token || typeof token !== "string") {
    return { authenticated: false };
  }

  const parts = token.split(".");
  if (parts.length !== 4) {
    return { authenticated: false };
  }

  const [sessionId, issuedAtStr, expiresAtStr, signature] = parts;
  if (!sessionId || !issuedAtStr || !expiresAtStr || !signature) {
    return { authenticated: false };
  }

  const expiresAt = Number(expiresAtStr);
  if (Number.isNaN(expiresAt) || Date.now() > expiresAt) {
    return { authenticated: false };
  }

  const secret = process.env["ADMIN_SESSION_SECRET"];
  if (!secret || secret.length < 32) {
    console.error("ADMIN_SESSION_SECRET is missing or insufficient (minimum 32 characters required).");
    return { authenticated: false };
  }

  const dataToVerify = `${sessionId}.${issuedAtStr}.${expiresAtStr}`;
  const expectedSignature = crypto.createHmac("sha256", secret).update(dataToVerify).digest("hex");

  // Constant-time comparison to prevent timing attacks
  const sigBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expectedSignature, "hex");

  if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
    return { authenticated: false };
  }

  return {
    authenticated: true,
    sessionId,
    expiresAt,
  };
}

/**
 * Reusable server-side protection guard for future admin write functions.
 * Throws a typed AdminUnauthorizedError if the request lacks a valid authenticated session.
 */
export async function requireAdminSession(): Promise<{ authenticated: true; sessionId: string }> {
  const session = await getAdminSession();
  if (!session.authenticated || !session.sessionId) {
    throw new AdminUnauthorizedError();
  }
  return { authenticated: true, sessionId: session.sessionId };
}

/**
 * Core server-side login logic.
 */
export async function loginAdmin(passwordInput: string): Promise<{ success: boolean; authenticated: boolean }> {
  assertServerContext();
  const password = passwordInput.trim();
  const storedHash = process.env["ADMIN_PASSWORD_HASH"];
  const secret = process.env["ADMIN_SESSION_SECRET"];

  if (!storedHash || !secret || secret.length < 32 || password.length === 0) {
    await delay(1200);
    throw new Error("Invalid credentials.");
  }

  let isValid = false;
  try {
    isValid = await bcrypt.compare(password, storedHash);
  } catch {
    isValid = false;
  }

  if (!isValid) {
    await delay(1200);
    throw new Error("Invalid credentials.");
  }

  const sessionId = crypto.randomBytes(32).toString("hex");
  const issuedAt = Date.now();
  const expiresAt = issuedAt + SESSION_MAX_AGE_SECONDS * 1000;
  const dataToSign = `${sessionId}.${issuedAt}.${expiresAt}`;
  const signature = crypto.createHmac("sha256", secret).update(dataToSign).digest("hex");
  const sessionToken = `${dataToSign}.${signature}`;

  setCookie(ADMIN_COOKIE_NAME, sessionToken, {
    path: "/",
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return {
    success: true,
    authenticated: true,
  };
}

/**
 * Core server-side check session logic.
 */
export async function checkAdminSession(): Promise<{ authenticated: boolean; expiresAt?: number | undefined }> {
  assertServerContext();
  const session = await getAdminSession();
  if (!session.authenticated) {
    return { authenticated: false };
  }
  return {
    authenticated: true,
    expiresAt: session.expiresAt,
  };
}

/**
 * Core server-side logout logic.
 */
export async function logoutAdmin(): Promise<{ success: boolean; authenticated: boolean }> {
  assertServerContext();
  deleteCookie(ADMIN_COOKIE_NAME, {
    path: "/",
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
  });
  return {
    success: true,
    authenticated: false,
  };
}
