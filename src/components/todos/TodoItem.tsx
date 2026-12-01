import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Todo } from "@/types";

export function TodoItem({
  todo,
  onToggle,
  onRemove,
}: {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <li className="flex items-center gap-3 py-2">
      <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo)} className="h-4 w-4" />
      <span className={cn("flex-1 text-sm", todo.done && "text-gray-400 line-through")}>{todo.title}</span>
      <Button variant="danger" onClick={() => onRemove(todo.id)}>
        Delete
      </Button>
    </li>
  );
}
