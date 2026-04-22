# Architecture — Client-Server

> Campsite Technologies uses a strict **client-server architecture**. This is the reference for all projects.

---

## Why Client-Server Over Server Actions

Lovable and similar AI tools generate Next.js projects using **server actions** (`'use server'` functions called directly from components). We **refactor these to client-server** because:

1. **Separation of concerns** — UI logic stays in the client, business logic stays on the server.
2. **Testability** — API routes are independently testable without rendering components.
3. **Reusability** — API routes can serve mobile apps, CLIs, and third-party integrations.
4. **Debuggability** — Network tab shows every request/response. Server actions are opaque.
5. **Scalability** — Easier to extract services into microservices later if needed.

---

## Layer Overview

```
┌─────────────────────────────────────────┐
│         CLIENT (React Components)        │
│  - UI rendering, user interactions       │
│  - React Query for server state          │
│  - Nuqs for URL state                   │
│  - Zod validation (client-side)          │
├─────────────────────────────────────────┤
│         API LAYER (Next.js API Routes)   │
│  - /app/api/[resource]/route.ts          │
│  - HTTP request/response handling        │
│  - Input validation (Zod)                │
│  - Auth checks                           │
│  - Calls service layer                   │
├─────────────────────────────────────────┤
│         SERVICE LAYER (Business Logic)   │
│  - /services/[resource]Service.ts        │
│  - Pure business logic                   │
│  - Returns plain objects / throws errors │
│  - NEVER returns HTTP responses          │
│  - NEVER calls redirect()               │
├─────────────────────────────────────────┤
│         DATA LAYER (Prisma ORM)          │
│  - Database queries                      │
│  - Only accessed by the service layer    │
│  - Prisma schema + migrations            │
└─────────────────────────────────────────┘
```

---

## Directory Structure

```
src/
├── app/
│   ├── api/                    # API routes (HTTP endpoints)
│   │   ├── users/
│   │   │   └── route.ts        # GET /api/users, POST /api/users
│   │   └── projects/
│   │       ├── route.ts        # GET /api/projects, POST /api/projects
│   │       └── [id]/
│   │           └── route.ts    # GET/PUT/DELETE /api/projects/:id
│   ├── (routes)/               # Page components (RSC by default)
│   │   ├── page.tsx
│   │   └── projects/
│   │       └── page.tsx
│   └── layout.tsx
├── components/                 # React components
│   ├── ui/                     # Generic UI primitives
│   └── features/               # Feature-specific components
├── hooks/                      # Custom React hooks
│   └── useProjects.ts          # React Query hooks
├── services/                   # Business logic (server-only)
│   ├── userService.ts
│   └── projectService.ts
├── schemas/                    # Zod validation schemas (shared)
│   ├── userSchema.ts
│   └── projectSchema.ts
├── lib/                        # Utilities, config, clients
│   ├── prisma.ts               # Prisma client singleton
│   ├── auth.ts                 # Better Auth config
│   └── queryClient.ts          # React Query client
└── types/                      # Shared TypeScript types
    └── index.ts
```

---

## Constraints

### Service Layer Rules
- **NEVER** return HTTP responses (no `NextResponse.json()`).
- **NEVER** call `redirect()`.
- **NEVER** import from React or Next.js client modules.
- **ALWAYS** return plain JavaScript objects or throw typed errors.
- **ONLY** this layer interacts directly with Prisma.

### API Route Rules
- **ALWAYS** validate input with Zod before calling service methods.
- **ALWAYS** check authentication/authorization before processing.
- **ALWAYS** return proper HTTP status codes.
- **NEVER** contain business logic — delegate to services.

### Component Rules
- **NEVER** import Prisma or access the database directly.
- **NEVER** contain business logic — call API routes via React Query.
- **Prefer Server Components** (RSC) for initial data loading.
- Use `'use client'` only for interactive components.

---

## Refactoring Lovable Projects

When you import a Lovable-generated project, follow this process:

### 1. Identify server actions
Search for `'use server'` directives and `server action` patterns.

### 2. Extract to service layer
Move business logic into `src/services/`. Remove HTTP/redirect concerns.

### 3. Create API routes
Create `src/app/api/` routes that call the service methods.

### 4. Update components
Replace direct server action calls with React Query hooks that call the API routes:

```typescript
// BEFORE (server action pattern from Lovable)
// src/actions/createProject.ts
'use server';
export async function createProject(data: FormData) {
  const project = await prisma.project.create({ ... });
  redirect(`/projects/${project.id}`);
}

// AFTER (client-server pattern)
// src/services/projectService.ts
export async function createProject(input: CreateProjectInput) {
  return prisma.project.create({ data: input });
}

// src/app/api/projects/route.ts
export async function POST(req: Request) {
  const body = await req.json();
  const input = createProjectSchema.parse(body);
  const project = await createProject(input);
  return NextResponse.json(project, { status: 201 });
}

// src/hooks/useCreateProject.ts
export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProjectInput) =>
      fetch('/api/projects', {
        method: 'POST',
        body: JSON.stringify(data),
      }).then(res => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
  });
}
```

---

## Error Handling

### Service Layer
Throw typed errors that the API layer can catch:

```typescript
export class NotFoundError extends Error {
  constructor(resource: string, id: string) {
    super(`${resource} with id ${id} not found`);
    this.name = 'NotFoundError';
  }
}
```

### API Layer
Catch service errors and map to HTTP status codes:

```typescript
try {
  const result = await projectService.getById(id);
  return NextResponse.json(result);
} catch (error) {
  if (error instanceof NotFoundError) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
}
```
