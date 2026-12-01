import { describe, expect, it } from "vitest";
import { registerSchema } from "@/validators/auth.schema";
import { updateTodoSchema } from "@/validators/todo.schema";

describe("validators", () => {
  it("register normalizes the email and rejects a short password", () => {
    expect(registerSchema.parse({ email: " A@B.com ", password: "password1" }).email).toBe("a@b.com");
    expect(registerSchema.safeParse({ email: "a@b.com", password: "123" }).success).toBe(false);
  });

  it("updateTodo requires at least one field", () => {
    expect(updateTodoSchema.safeParse({}).success).toBe(false);
    expect(updateTodoSchema.safeParse({ done: true }).success).toBe(true);
  });
});
