# EAce Learning

**[Tiếng Việt](README.vi.md)** | **English**

A full-stack e-learning platform built with **NestJS** (Fastify) and **Next.js 16**, managed as a monorepo with **Turborepo** and **pnpm workspaces**.

## Tech Stack

| Layer        | Technology                                                    |
| ------------ | ------------------------------------------------------------- |
| **Backend**  | NestJS 11, Fastify 5, TypeORM, PostgreSQL 15, Redis 6        |
| **Frontend** | Next.js 16, React 19, Tailwind CSS 4, Shadcn/Radix, Zustand  |
| **Auth**     | JWT + Passport (API), NextAuth (Web)                          |
| **i18n**     | next-intl (Vietnamese, English)                               |
| **Realtime** | Socket.io                                                     |
| **Monorepo** | Turborepo, pnpm workspaces                                    |

## Features

- **Authentication** — Register, login, JWT-based sessions, role-based access (Student / Instructor / Admin)
- **Course Management** — Create, publish, archive courses with categories, sections, and lessons
- **Enrollment & Progress** — Enroll in courses, track lesson completion
- **Reviews & Ratings** — Students can review and rate courses
- **Certificates** — Auto-generated certificates upon course completion
- **Notifications** — Real-time notifications via WebSocket
- **Dashboard** — Statistics views for Admin, Instructor, and Student roles
- **Admin Panel** — User management, category management, platform settings

## Project Structure

```
├── apps/
│   ├── api/                        # NestJS backend (Clean Architecture)
│   └── web/                        # Next.js frontend
├── packages/
│   ├── kernel/                     # Shared backend libraries
│   │   ├── common/                 #   Base entities, DTOs, utilities
│   │   ├── fastify/                #   Fastify adapter & plugins
│   │   ├── logger/                 #   Custom logger
│   │   └── health/                 #   Health check module
│   ├── types/                      # Shared TypeScript types & DTOs
│   ├── ui/                         # Shared UI components (Shadcn/Radix)
│   ├── eslint-config/              # Shared ESLint config
│   └── typescript-config/          # Shared tsconfig bases
├── docker/                         # Docker Compose (PostgreSQL + Redis)
└── turbo.json                      # Turborepo pipeline config
```

### API Architecture (Clean / Hexagonal)

```
infrastructure/  →  domain/  →  application/
  Controllers         Ports       Use Cases
  DTOs                Exceptions  Contracts (Symbol-based DI)
  Entities            Business    Implementations
  Repositories        Logic
```

## Getting Started

### Prerequisites

- **Node.js** >= 22
- **pnpm** (latest)
- **Docker** & **Docker Compose**

### 1. Clone & Install

```bash
git clone <repo-url>
cd EAce-learning
pnpm install
```

### 2. Start Infrastructure

```bash
cd docker
cp .env.example .env    # Adjust credentials if needed
docker-compose up -d
cd ..
```

This starts **PostgreSQL** (port 5432) and **Redis** (port 6379).

### 3. Configure Environment

Create `apps/api/.env` with:

```env
PORT=8000
DATABASE_URI=postgresql://postgres:password@localhost:5432/eacelearning
REDIS_URI=redis://:changeme_redis@localhost:6379
JWT_SECRET=your-secret-key-at-least-32-characters-long
JWT_EXPIRES_IN=3600
```

### 4. Run Development Servers

```bash
# Run everything
pnpm dev

# Or run individually
pnpm --filter api dev     # API at http://localhost:8000
pnpm --filter web dev     # Web at http://localhost:3000
```

## Scripts

| Command                         | Description                    |
| ------------------------------- | ------------------------------ |
| `pnpm dev`                      | Start all apps in dev mode     |
| `pnpm build`                    | Build all packages             |
| `pnpm lint`                     | Lint all packages              |
| `pnpm format`                   | Format with Prettier           |
| `pnpm typecheck`                | Type check all packages        |
| `pnpm --filter api test`        | Run API unit tests             |
| `pnpm --filter api test:e2e`    | Run API E2E tests              |
| `pnpm --filter api test:cov`    | Run API tests with coverage    |

## License

All rights reserved.
