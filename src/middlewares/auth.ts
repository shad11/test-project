import { NextResponse } from "next/server";
import { PROTECTED_PATHS } from "@/config/constants";
import type { Middleware } from "./chain";
import { hasValidSession, matchesPath } from "./session";

export const auth: Middleware = async (req, next) => {
  const { pathname } = req.nextUrl;
  if (matchesPath(pathname, PROTECTED_PATHS) && !(await hasValidSession(req))) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return next();
};
