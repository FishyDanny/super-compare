# Coding Standards

> These standards apply to all Campsite Technologies projects. Copy this file into new project repos and adapt as needed.

---

## TypeScript

- **Strict mode is mandatory.** Enable `"strict": true` in `tsconfig.json`.
- **`any` is forbidden.** Use `unknown` or define proper interfaces/types.
- **Prefer interfaces** for object shapes, `type` for unions/intersections.
- **Use `as const`** for literal values and enums where possible.

---

## Naming Conventions

| Element             | Convention        | Example                    |
| :------------------ | :---------------- | :------------------------- |
| Files (utils/hooks) | `camelCase.ts`    | `formatDate.ts`            |
| Files (components)  | `PascalCase.tsx`  | `RecipeCard.tsx`           |
| Components          | `PascalCase`      | `UserProfile`              |
| Variables/Functions | `camelCase`       | `getUserById`              |
| Constants           | `UPPER_SNAKE_CASE`| `MAX_RETRY_COUNT`          |
| Types/Interfaces    | `PascalCase`      | `UserResponse`             |
| Database tables     | `snake_case`      | `user_sessions`            |
| API routes          | `kebab-case`      | `/api/user-profiles`       |

---

## Imports

Group imports in this order, separated by blank lines:

```typescript
// 1. Built-in / Node modules
import { readFile } from 'fs/promises';

// 2. External packages
import { z } from 'zod';
import { prisma } from '@prisma/client';

// 3. Internal modules (absolute imports)
import { UserService } from '@/services/userService';
import { Button } from '@/components/Button';
```

- **Always use absolute imports** (`@/components/...`) over relative imports.
- **Never use barrel exports** (`index.ts` re-exports) — they hurt tree-shaking and create circular dependencies.

---

## Components

- One component per file.
- Colocate component-specific types, hooks, and utils in the same directory.
- Prefer **server components** by default. Add `'use client'` only when needed.
- **No `useEffect` for initial data fetching.** Use React Server Components or React Query.

### Component Structure

```
src/components/
├── UserCard/
│   ├── UserCard.tsx          # Component
│   ├── UserCard.test.tsx     # Tests
│   └── useUserCard.ts        # Component-specific hook (if needed)
```

---

## State Management

| State Type | Tool          | Use Case                            |
| :--------- | :------------ | :---------------------------------- |
| URL State  | Nuqs          | Filters, pagination, search params  |
| Server State | React Query | API data, caching, mutations        |
| Local State | useState     | UI toggles, form inputs             |

- **Never use `useEffect` for data fetching.** Use Server Components or React Query.
- **Never store server data in local state.** Use React Query's cache.

---

## Validation

- **Zod for all validation** — API inputs, form data, environment variables.
- Define schemas in `src/schemas/` and share between client and server.
- Never trust client input — validate on the server even if validated on the client.

```typescript
// src/schemas/userSchema.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
```

---

## Testing Philosophy

- **Unit tests** for service layer logic and utility functions (the stuff that breaks silently).
- **No component tests in MVP phase** — components are throwaway until validated.
- **E2E smoke tests** (Playwright): 1–2 tests per critical user flow (auth, core action).
- **The test rule**: If a bug would cost real users or real money, write a test for that path. Everything else can wait.

---

## Git & Commits

- **Branch strategy**: GitHub Flow — `main` + short-lived feature branches.
- `main` is always deployable.
- Squash merge to keep history clean.
- **Commit messages**: [Conventional Commits](https://www.conventionalcommits.org/)

```
feat: add user registration flow
fix: resolve null pointer in recipe search
chore: update dependencies
docs: add API documentation
refactor: extract auth logic to service layer
```

---

## Code Quality

- **ESLint** — run on every commit (CI enforced).
- **Prettier** — format on save, enforced in CI.
- **No commented-out code** — delete it, git has history.
- **No magic numbers** — extract to named constants.
- **No deeply nested logic** — early returns over nested if/else.

---

## Security (Non-Negotiable)

- **Auth**: Use Better Auth — never roll your own sessions.
- **Secrets**: `.env` never committed. `.env.example` committed with dummy values.
- **Input validation**: Zod on every API route and form submission.
- **SQL injection**: Prisma parameterized queries only.
- **HTTPS everywhere**: Automatic on Vercel/Railway.
- **Dependencies**: `npm audit` in CI, Dependabot enabled.
- **Rate limiting**: Add to API routes early (`@upstash/ratelimit` or similar).
