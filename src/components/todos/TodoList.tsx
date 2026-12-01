"use client";

import { Card } from "@/components/ui/Card";
import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "./TodoForm";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { todos, loading, error, add, toggle, remove } = useTodos();

  return (
    <Card className="space-y-4">
      <TodoForm onAdd={add} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {loading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : todos.length === 0 ? (
        <p className="text-sm text-gray-500">No todos yet</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {todos.map((t) => (
            <TodoItem key={t.id} todo={t} onToggle={toggle} onRemove={remove} />
          ))}
        </ul>
      )}
    </Card>
  );
}
