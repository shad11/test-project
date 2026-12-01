import type { Middleware } from "./chain";

const HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export const securityHeaders: Middleware = async (_req, next) => {
  const res = await next();
  for (const [k, v] of Object.entries(HEADERS)) res.headers.set(k, v);
  return res;
};
