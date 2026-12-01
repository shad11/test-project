import { NotFoundError } from "@/lib/errors";
import { todoRepository } from "@/repositories/todo.repository";
import type { Todo } from "@/types";
import type { CreateTodoInput, UpdateTodoInput } from "@/validators/todo.schema";

type TodoRow = { id: string; title: string; done: boolean; createdAt: Date };

const toDto = (t: TodoRow): Todo => ({
  id: t.id,
  title: t.title,
  done: t.done,
  createdAt: t.createdAt.toISOString(),
});

async function requireOwned(id: string, userId: string) {
  const todo = await todoRepository.findByIdForUser(id, userId);
  if (!todo) throw new NotFoundError("Todo not found");
  return todo;
}

export const todoService = {
  async list(userId: string): Promise<Todo[]> {
    return (await todoRepository.listByUser(userId)).map(toDto);
  },

  async create(userId: string, input: CreateTodoInput): Promise<Todo> {
    return toDto(await todoRepository.create({ title: input.title, userId }));
  },

  async update(userId: string, id: string, input: UpdateTodoInput): Promise<Todo> {
    await requireOwned(id, userId);
    return toDto(await todoRepository.update(id, input));
  },

  async remove(userId: string, id: string): Promise<void> {
    await requireOwned(id, userId);
    await todoRepository.remove(id);
  },
};
