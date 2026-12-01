import { beforeEach, describe, expect, it, vi } from "vitest";

type Row = { id: string; title: string; done: boolean; userId: string; createdAt: Date };
let rows: Row[] = [];
let seq = 0;

vi.mock("@/repositories/todo.repository", () => ({
  todoRepository: {
    listByUser: async (userId: string) => rows.filter((r) => r.userId === userId),
    findByIdForUser: async (id: string, userId: string) => rows.find((r) => r.id === id && r.userId === userId) ?? null,
    create: async (d: { title: string; userId: string }) => {
      const r = { id: `t${++seq}`, done: false, createdAt: new Date(), ...d };
      rows.push(r);
      return r;
    },
    update: async (id: string, d: Partial<Row>) => Object.assign(rows.find((r) => r.id === id)!, d),
    remove: async (id: string) => {
      rows = rows.filter((r) => r.id !== id);
    },
  },
}));

import { todoService } from "@/services/todo.service";
import { NotFoundError } from "@/lib/errors";

describe("todoService", () => {
  beforeEach(() => {
    rows = [];
  });

  it("a user sees only their own todos", async () => {
    await todoService.create("u1", { title: "A" });
    await todoService.create("u2", { title: "B" });
    expect((await todoService.list("u1")).map((t) => t.title)).toEqual(["A"]);
  });

  it("someone else's todo cannot be updated (404)", async () => {
    const t = await todoService.create("u1", { title: "A" });
    await expect(todoService.update("u2", t.id, { done: true })).rejects.toBeInstanceOf(NotFoundError);
    expect(rows[0].done).toBe(false);
  });

  it("someone else's todo cannot be deleted (404)", async () => {
    const t = await todoService.create("u1", { title: "A" });
    await expect(todoService.remove("u2", t.id)).rejects.toBeInstanceOf(NotFoundError);
    expect(rows).toHaveLength(1);
  });

  it("the owner can mark it done and delete it", async () => {
    const t = await todoService.create("u1", { title: "A" });
    expect((await todoService.update("u1", t.id, { done: true })).done).toBe(true);
    await todoService.remove("u1", t.id);
    expect(rows).toHaveLength(0);
  });
});
