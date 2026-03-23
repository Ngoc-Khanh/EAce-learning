<div align="center">

# EAce Learning

**A modern, full-stack e-learning platform built with NestJS and Next.js**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-6-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.8-EF4444?logo=turborepo&logoColor=white)](https://turbo.build/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**[Tieng Viet](README.vi.md)** | **English**

</div>

---

## Overview

EAce Learning is a comprehensive e-learning platform that enables instructors to create and manage courses, and students to enroll, learn, take quizzes, and earn certificates. Built as a monorepo with clean architecture principles, it features real-time notifications, multi-language support, and role-based access control.

### Key Highlights

- **3 User Roles** - Student, Instructor, Admin with dedicated dashboards
- **Course Management** - Create courses with sections, lessons (video/text), and quizzes
- **Learning Experience** - Lesson player with progress tracking, auto-graded quizzes
- **Certificates** - Auto-generated PDF certificates with public verification
- **Real-time** - WebSocket notifications via Socket.io
- **Internationalization** - Vietnamese and English support
- **Dark/Light Theme** - Full theme support with one-click toggle

---

## Features

### For Students

| Feature | Description |
|---------|-------------|
| **Browse Courses** | Search, filter by category/level/price, sort by rating |
| **Enroll** | One-click enrollment with course progress tracking |
| **Lesson Player** | Video player (YouTube) and rich text content viewer |
| **Quizzes** | Auto-graded quizzes with attempt history and score tracking |
| **Progress Tracking** | Per-lesson completion tracking with course progress bar |
| **Certificates** | Auto-generated PDF certificates upon course completion |
| **Reviews** | Rate and review completed courses (1-5 stars) |
| **Notifications** | Real-time notifications for enrollment, quiz results, certificates |
| **Dashboard** | Personal stats - enrolled, in-progress, completed courses |

### For Instructors

| Feature | Description |
|---------|-------------|
| **Course Builder** | Create courses with sections, lessons, and quizzes |
| **Content Types** | Video lessons (YouTube URL) and rich text lessons |
| **Quiz Builder** | Create quizzes with single/multiple choice questions |
| **Reordering** | Reorder sections and lessons within a course |
| **Status Workflow** | Draft -> Published -> Archived lifecycle |
| **Dashboard** | Stats - total courses, students, enrollments |

### For Admins

| Feature | Description |
|---------|-------------|
| **User Management** | View all users, change roles, ban/activate accounts |
| **Category Management** | CRUD categories with parent-child hierarchy |
| **Dashboard** | Platform-wide stats - users, courses, enrollments |

---

## Tech Stack

### Backend (`apps/api`)

| Technology | Purpose |
|-----------|---------|
| **NestJS 11** + **Fastify 5** | API framework with high-performance HTTP server |
| **TypeORM** + **PostgreSQL 15** | ORM and relational database |
| **Redis 6** | Caching layer |
| **Passport + JWT** | Authentication and authorization |
| **Argon2** | Password hashing |
| **Socket.io** | Real-time WebSocket notifications |
| **Cloudinary** | Image and video upload/storage |
| **Nodemailer** | Transactional emails (welcome, reset password, certificates) |
| **PDFKit** | Certificate PDF generation |
| **Swagger/Scalar** | Auto-generated API documentation |
| **Joi** | Environment config validation at startup |

### Frontend (`apps/web`)

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** + **React 19** | Full-stack React framework with App Router |
| **NextAuth** | Client-side authentication |
| **next-intl** | Internationalization (vi, en) |
| **Tailwind CSS 4** | Utility-first styling |
| **Shadcn/Radix UI** | Accessible component library |
| **Zustand** | Lightweight state management |
| **React Query** | Server state management and data fetching |
| **react-hook-form + Zod** | Form handling with schema validation |
| **Socket.io Client** | Real-time notification updates |
| **next-themes** | Dark/Light mode support |
| **Lucide React** | Icon library |

### Infrastructure

| Technology | Purpose |
|-----------|---------|
| **Turborepo** | Monorepo build orchestration with caching |
| **pnpm** | Fast, disk-efficient package manager |
| **Docker Compose** | Local development services (PostgreSQL + Redis) |
| **SWC** | Fast TypeScript compilation for API |
| **Turbopack** | Fast bundler for Next.js development |

---

## Architecture

### Monorepo Structure

```
eace-learning/
├── apps/
│   ├── api/                          # NestJS backend
│   └── web/                          # Next.js frontend
├── packages/
│   ├── kernel/                       # Shared backend libraries
│   │   ├── common/                   #   Base entities, DTOs, utilities
│   │   ├── fastify/                  #   Fastify adapter & plugins
│   │   ├── logger/                   #   Structured logging
│   │   ├── health/                   #   Health check endpoints
│   │   └── @template/                #   Template for new kernel packages
│   ├── types/                        # Shared TypeScript types & DTOs
│   ├── ui/                           # Shared UI components (Shadcn/Radix)
│   ├── eslint-config/                # Shared ESLint flat config
│   └── typescript-config/            # Shared tsconfig bases
├── docker/                           # Docker Compose (PostgreSQL + Redis)
└── turbo.json                        # Turborepo pipeline config
```

### API - Clean / Hexagonal Architecture

The backend follows strict layer separation with dependency inversion:

```
┌─────────────────────────────────────────────────────────────┐
│  Infrastructure                                              │
│  Controllers, DTOs, TypeORM Entities & Repositories          │
│  Config (Joi), External Services (Email, Upload, WebSocket)  │
├─────────────────────────────────────────────────────────────┤
│  Application                                                 │
│  Use Cases (55+), Symbol-based DI Contracts                  │
├─────────────────────────────────────────────────────────────┤
│  Domain                                                      │
│  Business Rules, Port Interfaces, Domain Exceptions          │
│  (No framework dependencies)                                 │
└─────────────────────────────────────────────────────────────┘
```

**Key patterns:**

- **Symbol-based Dependency Injection** - Use case interfaces defined as `Symbol('IFooUseCase')` in `application/contracts/`, bound via NestJS module providers
- **Entity Mixin Pattern** - Entities compose base behaviors using `ts-mixer` (`PostgresBaseEntity`, `PostgresDistributedEntity`, `PostgresAuditableEntity`)
- **Port/Adapter Pattern** - Domain defines port interfaces (`IEmailService`, `IUploadService`, `INotificationService`), infrastructure provides implementations

### Frontend Architecture

```
apps/web/src/
├── app/[locale]/                     # Next.js App Router (i18n routing)
│   ├── (auth)/                       #   Login, Register, Forgot Password
│   ├── apps/                         #   Authenticated app pages
│   │   ├── courses/                  #     Browse & Course Detail
│   │   │   └── [slug]/learn/        #     Lesson Player (video/text/quiz)
│   │   ├── my-courses/               #     Enrolled/Created courses
│   │   │   └── [slug]/manage/       #     Course content management
│   │   ├── dashboard/                #     Role-based dashboards
│   │   ├── admin/                    #     Admin panel & user management
│   │   ├── certificates/             #     List, Download, Public Verify
│   │   ├── notifications/            #     Real-time notifications
│   │   ├── profile/                  #     User profile & avatar
│   │   └── settings/                 #     Theme & language preferences
│   └── page.tsx                      #   Landing page
├── components/                       # Reusable UI components
├── lib/
│   ├── hooks/                        #   Custom hooks (useSocket, etc.)
│   ├── services/                     #   Typed API client
│   ├── i18n/locales/                 #   Locale files (en, vi)
│   └── stores/                       #   Zustand stores
└── types/                            # Frontend-specific types
```

---

## Pages & Routes

### Public Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page - Hero, Why Choose Us, Industries, Features, FAQ, Testimonials |
| `/login` | Email/password login |
| `/register` | Registration with role selection (Student/Instructor) |
| `/forgot-password` | Password reset via email |
| `/certificates/verify` | Public certificate verification by code |

### Student Pages

| Route | Description |
|-------|-------------|
| `/courses` | Browse courses with search, filters (category, level, price), pagination |
| `/courses/:slug` | Course detail - sections, lessons, reviews, enrollment button |
| `/courses/:slug/learn/:lessonId` | Lesson player - video/text content, quiz, progress tracking |
| `/my-courses` | List of enrolled courses with progress bars |
| `/dashboard` | Personal learning stats |
| `/certificates` | Earned certificates with PDF download |
| `/notifications` | Real-time notification feed |
| `/profile` | Edit profile, upload avatar |
| `/settings` | Theme and language preferences |

### Instructor Pages

| Route | Description |
|-------|-------------|
| `/my-courses` | List of created courses |
| `/my-courses/:slug/manage` | Manage sections, lessons, quizzes - add, edit, reorder |
| `/dashboard` | Teaching stats - courses, students, enrollments |

### Admin Pages

| Route | Description |
|-------|-------------|
| `/admin` | Admin overview with quick actions |
| `/admin/users` | User management table - roles, status, filtering |
| `/dashboard` | Platform-wide stats |

---

## API Endpoints

All endpoints are prefixed with `/api/eace-learning/`.

| Module | Endpoint | Methods | Auth |
|--------|----------|---------|------|
| **Auth** | `/auths` | `POST register` `POST login` `PATCH change-password` `POST forgot-password` `POST reset-password` `GET profile` | Mixed |
| **Courses** | `/courses` | `GET list` `GET /:slug` `POST create` `PATCH /:slug` `PATCH /:slug/status` `DELETE /:slug` | Mixed |
| **Categories** | `/categories` | `GET all` `POST create` `PATCH /:id` `DELETE /:id` | Admin |
| **Sections** | `/sections` | `POST create` `PATCH /:id` `DELETE /:id` `PUT reorder` | Instructor |
| **Lessons** | `/lessons` | `GET content` `GET /:id` `POST create` `PATCH /:id` `DELETE /:id` `PUT reorder` | Mixed |
| **Enrollments** | `/enrollments` | `POST enroll` `GET my-courses` `PATCH /:id/status` | Student |
| **Progress** | `/progress` | `POST complete` `GET /courses/:id` `DELETE /courses/:id/reset` | Student |
| **Quizzes** | `/quizzes` | `POST create` `GET /:id` `POST /:id/attempts` `GET /:id/attempts` `DELETE /:id` | Mixed |
| **Reviews** | `/reviews` | `POST create` `GET /courses/:id` | Student |
| **Certificates** | `/certificates` | `GET me` `GET verify/:code` `GET /:code/pdf` | Mixed |
| **Dashboard** | `/dashboard` | `GET admin` `GET instructor` `GET student` | Role-based |
| **Users** | `/users` | `GET list` `GET /me` `PATCH /me` `POST /me/avatar` `PATCH /:id/role` `PATCH /:id/status` | Mixed |
| **Notifications** | `/notifications` | `GET list` `GET unread-count` `PATCH /:id/read` `PATCH read-all` | Auth |
| **Upload** | `/upload` | `POST` | Auth |

---

## Database Schema

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│   User   │────<│  Course  │────<│ Section  │────<│  Lesson  │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
     │                │                │                  │
     │                │                │                  │
     v                v                v                  v
┌──────────┐   ┌──────────┐     ┌──────────┐   ┌────────────────┐
│Enrollment│   │  Review  │     │   Quiz   │   │ LessonProgress │
└──────────┘   └──────────┘     └──────────┘   └────────────────┘
                                     │
                                     v
                               ┌──────────┐     ┌──────────┐
                               │ Question │────<│  Answer  │
                               └──────────┘     └──────────┘
                                     │
                                     v
┌──────────────┐              ┌─────────────┐
│ Certificate  │              │ QuizAttempt │
└──────────────┘              └─────────────┘

┌──────────┐     ┌──────────────┐
│ Category │     │ Notification │
└──────────┘     └──────────────┘
```

**14 entities** using UUID global identifiers (`PostgresDistributedEntity` mixin) for external references and auto-increment IDs for internal relations.

---

## Getting Started

### Prerequisites

- **Node.js** >= 20
- **pnpm** 9.x (`corepack enable && corepack prepare pnpm@9.0.6 --activate`)
- **Docker** & **Docker Compose** (for PostgreSQL and Redis)

### 1. Clone and install

```bash
git clone https://github.com/your-username/eace-learning.git
cd eace-learning
pnpm install
```

### 2. Start infrastructure

```bash
cd docker
cp .env.example .env    # Edit credentials if needed
docker-compose up -d
cd ..
```

This starts:
- **PostgreSQL 15** on port `5432`
- **Redis 6** on port `6379`

### 3. Configure environment

Create `apps/api/.env`:

```env
# Server
PORT=8000

# Database
DATABASE_URI=postgresql://postgres:password@localhost:5432/eacelearning

# Redis
REDIS_URI=redis://:password@localhost:6379

# JWT
JWT_SECRET=your-secret-key-at-least-32-chars
JWT_EXPIRES_IN=3600

# Cloudinary (file uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# SMTP (emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
```

### 4. Run development servers

```bash
# Run all apps simultaneously
pnpm dev

# Or run individually
pnpm --filter api dev     # API on http://localhost:8000
pnpm --filter web dev     # Web on http://localhost:3000
```

### 5. Access the application

| Service | URL |
|---------|-----|
| Web App | http://localhost:3000 |
| API Server | http://localhost:8000 |
| API Docs (Swagger/Scalar) | http://localhost:8000/docs |

---

## Scripts

### Root (via Turborepo)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format all files with Prettier |
| `pnpm typecheck` | Type-check all packages |

### API (`apps/api`)

| Command | Description |
|---------|-------------|
| `pnpm --filter api dev` | Start API in watch mode (SWC) |
| `pnpm --filter api test` | Run unit tests (Jest) |
| `pnpm --filter api test:watch` | Jest watch mode |
| `pnpm --filter api test:e2e` | End-to-end tests |
| `pnpm --filter api test:cov` | Test coverage report |

### Web (`apps/web`)

| Command | Description |
|---------|-------------|
| `pnpm --filter web dev` | Start Next.js dev with Turbopack |
| `pnpm --filter web build` | Production build |

---

## Shared Packages

| Package | Scope | Description |
|---------|-------|-------------|
| `kernel/common` | `@eace-learning/lib.common` | Base entities, response DTOs, utilities (slugify, UUID) |
| `kernel/fastify` | `@eace-learning/lib.fastify` | Fastify adapter configuration and plugins |
| `kernel/logger` | `@eace-learning/lib.logger` | Structured logging service |
| `kernel/health` | `@eace-learning/lib.health` | Health check module |
| `kernel/@template` | - | Template for creating new kernel packages |
| `types` | `@eace-learning/lib.types` | Shared TypeScript types, entities, DTOs, enums |
| `ui` | `@workspace/ui` | 23 Shadcn/Radix UI components |
| `eslint-config` | `@workspace/eslint-config` | Shared ESLint flat config |
| `typescript-config` | `@workspace/typescript-config` | Shared tsconfig bases |

---

## License

This project is licensed under the [MIT License](./LICENSE).

**Copyright (c) 2026 Ngoc Khanh**
