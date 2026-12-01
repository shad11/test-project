import { db } from "@/lib/db";

export const userRepository = {
  findByEmail: (email: string) => db.user.findUnique({ where: { email } }),
  findById: (id: string) => db.user.findUnique({ where: { id } }),
  create: (data: { email: string; passwordHash: string }) => db.user.create({ data }),
};
