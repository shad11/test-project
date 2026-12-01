import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { REQUEST_ID_HEADER } from "@/config/constants";
import { AppError, UnauthorizedError } from "@/lib/errors";
import { logger } from "@/lib/logger";
import { getSessionUser } from "@/services/session.service";
import type { User } from "@/types";

export type RouteContext = { params: Promise<Record<string, string>> };
type Handler = (req: Request, ctx: RouteContext) => Promise<Response>;
type AuthedHandler = (req: Request, ctx: RouteContext & { user: User }) => Promise<Response>;

export const json = <T>(data: T, status = 200) => NextResponse.json({ data }, { status });

function errorResponse(status: number, code: string, message: string, details?: unknown) {
  return NextResponse.json({ error: { code, message, details } }, { status });
}

export function withErrorHandler(handler: Handler): Handler {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof ZodError) {
        return errorResponse(400, "VALIDATION_ERROR", "Invalid data", err.issues);
      }
      if (err instanceof AppError) {
        return errorResponse(err.status, err.code, err.message, err.details);
      }
      logger.error("Unhandled error", {
        requestId: req.headers.get(REQUEST_ID_HEADER),
        error: err instanceof Error ? err.stack : String(err),
      });
      return errorResponse(500, "INTERNAL_ERROR", "Internal server error");
    }
  };
}

/** Additionally verifies the session (middleware/proxy is not the only protection). */
export function withAuth(handler: AuthedHandler): Handler {
  return withErrorHandler(async (req, ctx) => {
    const user = await getSessionUser();
    if (!user) throw new UnauthorizedError();
    return handler(req, { ...ctx, user });
  });
}

/** Reads the JSON body; invalid JSON yields an empty object, which zod will reject. */
export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
