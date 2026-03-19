# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

EAce Learning — a full-stack monorepo with a NestJS/Fastify API backend and Next.js 16 frontend, managed by Turborepo with pnpm workspaces.

## Common Commands

```bash
# Root (runs across all packages via Turborepo)
pnpm install            # Install all dependencies (pnpm required, node >= 22)
pnpm build              # Build everything
pnpm dev                # Dev mode for all apps
pnpm lint               # Lint all packages
pnpm format             # Prettier format all
pnpm typecheck          # Type check all packages

# API (apps/api)
pnpm --filter api dev           # Run API in watch mode (SWC)
pnpm --filter api test          # Run unit tests (Jest)
pnpm --filter api test:watch    # Jest watch mode
pnpm --filter api test:e2e      # E2E tests
pnpm --filter api test:cov      # Coverage

# Web (apps/web)
pnpm --filter web dev           # Next.js dev with Turbopack

# Infrastructure
cd docker && docker-compose up -d   # Start PostgreSQL + Redis
```

## Architecture

### Monorepo Layout

- `apps/api` — NestJS backend (Fastify adapter, TypeORM/PostgreSQL, Redis cache)
- `apps/web` — Next.js 16 frontend (React 19, next-intl, next-auth, Shadcn/Radix, TailwindCSS 4, Zustand)
- `packages/kernel/` — Shared backend libraries (`common`, `fastify`, `logger`, `health`, `@template`)
- `packages/ui/` — Shared UI component library (Shadcn/Radix)
- `packages/types/` — Shared TypeScript type definitions
- `packages/eslint-config/` — Shared ESLint flat config
- `packages/typescript-config/` — Shared tsconfig bases (`base.json`, `nextjs.json`, `react-library.json`)

### API Clean Architecture (apps/api/src)

The API follows **Clean/Hexagonal Architecture** with strict layer separation:

```
infrastructure/ → domain/ → application/
```

- **`domain/`** — Business logic, port interfaces (in `ports/`), domain exceptions. No framework dependencies.
- **`application/`** — Use cases. Interfaces defined as Symbols in `contracts/`, implementations in `implementations/`.
- **`infrastructure/`** — Controllers, DTOs, TypeORM entities/repositories, config (Joi-validated).

### Key Patterns

**Symbol-based Dependency Injection**: Use case interfaces are defined as `Symbol('IFooUseCase')` in `application/contracts/`, bound to implementations in NestJS modules via `{ provide: Symbol, useClass: Impl }`.

**Entity Mixin Pattern**: Entities extend multiple base classes via `ts-mixer`:
```typescript
export class FooEntity extends Mixin(PostgresBaseEntity, PostgresDistributedEntity) { ... }
```
- `PostgresBaseEntity` — auto-increment ID
- `PostgresDistributedEntity` — UUID global identifier

**Kernel packages** are published under `@eace-learning/lib.*` scope. Use `packages/kernel/@template` as a starting point for new kernel packages.

### Environment

Required services (via `docker/docker-compose.yml`): PostgreSQL 15 on port 5432, Redis 6 on port 6379. See `docker/.env.example` for connection strings. API config is validated at startup via Joi schema in `infrastructure/config/config.schema.ts`.
