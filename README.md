# App (Next.js)

Next.js (App Router) + TypeScript + Tailwind, PostgreSQL + Prisma, JWT session in an httpOnly cookie, zod, Vitest.

## Getting started

```bash
npm install
cp .env.example .env        # set DATABASE_URL (PostgreSQL) and SESSION_SECRET (>= 32 characters)
npx prisma migrate deploy   # applies migrations to your DB (for development: migrate dev)
npm run dev
```

Commands: `npm run lint`, `npm run build`, `npm test`.

## Layers

```
app/api/**/route.ts  →  src/api/<resource>/handlers.ts  →  services  →  repositories  →  db
UI (app/, components/) →  lib/api-client  →  /api/*
```

- `src/app/api/**/route.ts` — only re-exports the handlers (Next only sees routes inside `app/`).
- `src/api/*/handlers.ts` — HTTP: parse the request, zod validation, call the service, return JSON. No business logic or Prisma.
- `src/services` — business logic; knows nothing about `Request/Response`; throws `AppError`.
- `src/repositories` — the only place that uses Prisma.
- `src/proxy.ts` + `src/middlewares/*` — chain (request-id, security-headers, auth, guest-only).
  In Next 16 `middleware.ts` was renamed to `proxy.ts`.

### Dependency rules

Imports only go downward according to the diagram above: a repository does not import a service, a service does not import handlers, etc.
Proxy is not the only protection: `withAuth` re-checks the session in the API, and the dashboard layout does so on the server.

## API

| Method        | Path                                | Description                                 |
| ------------- | ----------------------------------- | ------------------------------------------- |
| POST          | /api/auth/register, /login, /logout | authentication                              |
| GET           | /api/auth/me                        | current user                                |
| GET, POST     | /api/todos                          | list / create                               |
| PATCH, DELETE | /api/todos/:id                      | update / delete (someone else's todo → 404) |

## Database

PostgreSQL via Prisma 7 (driver adapter `@prisma/adapter-pg`). The connection string is `DATABASE_URL`.
For MySQL: change `provider` in `prisma/schema.prisma`, the adapter in `src/lib/db.ts`
(`@prisma/adapter-mariadb`) and regenerate the migrations.
