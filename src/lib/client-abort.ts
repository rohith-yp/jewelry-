/**
 * Identifies errors caused solely by the HTTP client disconnecting or cancelling
 * an in-flight request (e.g., navigation, refresh, or cancelled fetch).
 *
 * Requires `request.signal.aborted === true` so upstream failures (such as a
 * Supabase network error or timeout while the client is still connected) are
 * never misclassified or suppressed.
 */
export function isClientDisconnectError(error: unknown, request?: Request): boolean {
  if (!request?.signal?.aborted) {
    return false;
  }

  let current: unknown = error;
  for (let depth = 0; depth < 5 && current != null; depth++) {
    if (current === request.signal.reason) {
      return true;
    }

    if (current instanceof Error) {
      const code = (current as { code?: unknown }).code;
      if (
        current.name === "AbortError" ||
        code === "ERR_STREAM_PREMATURE_CLOSE" ||
        (code === "ECONNRESET" && current.message === "aborted") ||
        (current.message === "aborted" && Boolean(current.stack?.includes("abortIncoming")))
      ) {
        return true;
      }
      current = current.cause;
      continue;
    }

    if (typeof current === "object" && "cause" in current) {
      current = (current as { cause?: unknown }).cause;
      continue;
    }

    break;
  }

  return false;
}
