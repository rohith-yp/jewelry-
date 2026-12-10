import "./lib/error-capture";

import {
  createServerEntry,
  createStartHandler,
  defaultStreamHandler,
  handleStartError,
  type RequestOptions,
} from "@tanstack/react-start/server";
import { isClientDisconnectError } from "./lib/client-abort";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

const startFetch = createStartHandler(defaultStreamHandler);

const startServerEntry = createServerEntry({
  async fetch(request, requestOpts) {
    try {
      return await startFetch(request, requestOpts);
    } catch (error) {
      if (isClientDisconnectError(error, request)) {
        return new Response(null, {
          status: 499,
          statusText: "Client Closed Request",
        });
      }
      return handleStartError(error);
    }
  },
});

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, _ctx: unknown) {
    try {
      const response = await startServerEntry.fetch(
        request,
        env as RequestOptions<unknown>,
      );
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      if (isClientDisconnectError(error, request)) {
        return new Response(null, {
          status: 499,
          statusText: "Client Closed Request",
        });
      }
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
