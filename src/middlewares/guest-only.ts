import { NextResponse } from "next/server";
import { GUEST_ONLY_PATHS } from "@/config/constants";
import type { Middleware } from "./chain";
import { hasValidSession, matchesPath } from "./session";

export const guestOnly: Middleware = async (req, next) => {
  const { pathname } = req.nextUrl;
  if (matchesPath(pathname, GUEST_ONLY_PATHS) && (await hasValidSession(req))) {
    return NextResponse.redirect(new URL("/todos", req.url));
  }
  return next();
};
