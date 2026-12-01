import { json, readJson, withAuth } from "@/lib/api-handler";
import { todoService } from "@/services/todo.service";
import { createTodoSchema, updateTodoSchema } from "@/validators/todo.schema";

export const list = withAuth(async (_req, { user }) => json(await todoService.list(user.id)));

export const create = withAuth(async (req, { user }) => {
  const input = createTodoSchema.parse(await readJson(req));
  return json(await todoService.create(user.id, input), 201);
});

export const update = withAuth(async (req, { user, params }) => {
  const { id } = await params;
  const input = updateTodoSchema.parse(await readJson(req));
  return json(await todoService.update(user.id, id, input));
});

export const remove = withAuth(async (_req, { user, params }) => {
  const { id } = await params;
  await todoService.remove(user.id, id);
  return json({ ok: true });
});
