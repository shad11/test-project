import { NextResponse, type NextRequest } from "next/server";

export type Next = () => Promise<NextResponse>;
export type Middleware = (req: NextRequest, next: Next) => Promise<NextResponse>;

/**
 * Composes middleware into a chain: the first in the list runs first and
 * wraps the rest. A middleware may change req.headers before calling next()
 * (they will reach the route in the request), change the response after next()
 * or return its own response (a redirect) without calling next().
 */
export function compose(...middlewares: Middleware[]) {
  return (req: NextRequest): Promise<NextResponse> => {
    const run = (i: number): Promise<NextResponse> => {
      const mw = middlewares[i];
      if (!mw) return Promise.resolve(NextResponse.next({ request: { headers: req.headers } }));
      return mw(req, () => run(i + 1));
    };
    return run(0);
  };
}
