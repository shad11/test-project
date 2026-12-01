import { auth } from "@/middlewares/auth";
import { compose } from "@/middlewares/chain";
import { guestOnly } from "@/middlewares/guest-only";
import { requestId } from "@/middlewares/request-id";
import { securityHeaders } from "@/middlewares/security-headers";

// In Next 16 the `middleware.ts` file was renamed to `proxy.ts`.
// requestId and securityHeaders are outermost so the headers are present on redirects too.
export const proxy = compose(requestId, securityHeaders, auth, guestOnly);

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
