import { json, readJson, withAuth, withErrorHandler } from "@/lib/api-handler";
import { authService } from "@/services/auth.service";
import { createSession, destroySession } from "@/services/session.service";
import { loginSchema, registerSchema } from "@/validators/auth.schema";

export const register = withErrorHandler(async (req) => {
  const input = registerSchema.parse(await readJson(req));
  const user = await authService.register(input);
  await createSession(user.id);
  return json(user, 201);
});

export const login = withErrorHandler(async (req) => {
  const input = loginSchema.parse(await readJson(req));
  const user = await authService.login(input);
  await createSession(user.id);
  return json(user);
});

export const logout = withErrorHandler(async () => {
  await destroySession();
  return json({ ok: true });
});

export const me = withAuth(async (_req, { user }) => json(user));
