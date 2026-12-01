"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import type { Todo } from "@/types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.todos
      .list()
      .then(setTodos)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const run = useCallback(async (action: () => Promise<void>) => {
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    }
  }, []);

  const add = (title: string) =>
    run(async () => {
      const todo = await api.todos.create(title);
      setTodos((prev) => [todo, ...prev]);
    });

  const toggle = (todo: Todo) =>
    run(async () => {
      const updated = await api.todos.update(todo.id, { done: !todo.done });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    });

  const remove = (id: string) =>
    run(async () => {
      await api.todos.remove(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    });

  return { todos, loading, error, add, toggle, remove };
}
