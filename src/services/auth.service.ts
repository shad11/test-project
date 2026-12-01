import bcrypt from "bcryptjs";
import { BCRYPT_ROUNDS } from "@/config/constants";
import { ConflictError, UnauthorizedError } from "@/lib/errors";
import { userRepository } from "@/repositories/user.repository";
import type { User } from "@/types";
import type { LoginInput, RegisterInput } from "@/validators/auth.schema";

export const authService = {
  async register({ email, password }: RegisterInput): Promise<User> {
    if (await userRepository.findByEmail(email)) {
      throw new ConflictError("A user with this email already exists");
    }
    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await userRepository.create({ email, passwordHash });
    return { id: user.id, email: user.email };
  },

  async login({ email, password }: LoginInput): Promise<User> {
    const user = await userRepository.findByEmail(email);
    const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
    if (!user || !ok) throw new UnauthorizedError("Invalid email or password");
    return { id: user.id, email: user.email };
  },
};
