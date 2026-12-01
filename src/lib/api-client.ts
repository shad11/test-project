import type { Todo, User } from "@/types";

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiClientError(body?.error?.message ?? "Request failed", res.status, body?.error?.code);
  }
  return body.data as T;
}

const send = (method: string, body?: unknown): RequestInit => ({
  method,
  body: body === undefined ? undefined : JSON.stringify(body),
});

export const api = {
  auth: {
    register: (input: { email: string; password: string }) =>
      request<User>("/api/auth/register", send("POST", input)),
    login: (input: { email: string; password: string }) =>
      request<User>("/api/auth/login", send("POST", input)),
    logout: () => request<{ ok: true }>("/api/auth/logout", send("POST")),
    me: () => request<User>("/api/auth/me"),
  },
  todos: {
    list: () => request<Todo[]>("/api/todos"),
    create: (title: string) => request<Todo>("/api/todos", send("POST", { title })),
    update: (id: string, patch: { title?: string; done?: boolean }) =>
      request<Todo>(`/api/todos/${id}`, send("PATCH", patch)),
    remove: (id: string) => request<{ ok: true }>(`/api/todos/${id}`, send("DELETE")),
  },
};
