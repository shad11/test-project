import { db } from "@/lib/db";

export const todoRepository = {
  listByUser: (userId: string) =>
    db.todo.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
  findByIdForUser: (id: string, userId: string) => db.todo.findFirst({ where: { id, userId } }),
  create: (data: { title: string; userId: string }) => db.todo.create({ data }),
  update: (id: string, data: { title?: string; done?: boolean }) =>
    db.todo.update({ where: { id }, data }),
  remove: (id: string) => db.todo.delete({ where: { id } }),
};
