import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { SESSION_COOKIE, SESSION_TTL_SECONDS } from "@/config/constants";
import { env } from "@/lib/env";
import { userRepository } from "@/repositories/user.repository";
import type { User } from "@/types";

const secret = () => new TextEncoder().encode(env.SESSION_SECRET);

export async function createSession(userId: string): Promise<void> {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret());

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

/** Returns the user id from a valid session, or null. */
export async function readSessionUserId(): Promise<string | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}

/** Returns the current user (checking that they still exist in the DB). */
export async function getSessionUser(): Promise<User | null> {
  const id = await readSessionUserId();
  if (!id) return null;
  const user = await userRepository.findById(id);
  return user ? { id: user.id, email: user.email } : null;
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}
