import { beforeEach, describe, expect, it, vi } from "vitest";

const users = new Map<string, { id: string; email: string; passwordHash: string }>();

vi.mock("@/repositories/user.repository", () => ({
  userRepository: {
    findByEmail: async (email: string) => users.get(email) ?? null,
    create: async (d: { email: string; passwordHash: string }) => {
      const u = { id: `u${users.size + 1}`, ...d };
      users.set(d.email, u);
      return u;
    },
  },
}));

import { authService } from "@/services/auth.service";
import { ConflictError, UnauthorizedError } from "@/lib/errors";

describe("authService", () => {
  beforeEach(() => users.clear());

  it("registers a user and hashes the password", async () => {
    const user = await authService.register({ email: "a@b.com", password: "password1" });
    expect(user.email).toBe("a@b.com");
    expect(users.get("a@b.com")!.passwordHash).not.toBe("password1");
  });

  it("throws Conflict on a duplicate email", async () => {
    await authService.register({ email: "a@b.com", password: "password1" });
    await expect(authService.register({ email: "a@b.com", password: "password2" })).rejects.toBeInstanceOf(ConflictError);
  });

  it("logs in with the correct password", async () => {
    await authService.register({ email: "a@b.com", password: "password1" });
    await expect(authService.login({ email: "a@b.com", password: "password1" })).resolves.toMatchObject({ email: "a@b.com" });
  });

  it("throws Unauthorized on a wrong password or unknown email", async () => {
    await authService.register({ email: "a@b.com", password: "password1" });
    await expect(authService.login({ email: "a@b.com", password: "wrong" })).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(authService.login({ email: "x@b.com", password: "password1" })).rejects.toBeInstanceOf(UnauthorizedError);
  });
});
