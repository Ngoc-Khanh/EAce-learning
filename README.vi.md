# EAce Learning

**Tiếng Việt** | **[English](README.md)**

Nền tảng học trực tuyến full-stack được xây dựng với **NestJS** (Fastify) và **Next.js 16**, quản lý dưới dạng monorepo với **Turborepo** và **pnpm workspaces**.

## Công Nghệ Sử Dụng

| Tầng             | Công nghệ                                                    |
| ---------------- | ------------------------------------------------------------- |
| **Backend**      | NestJS 11, Fastify 5, TypeORM, PostgreSQL 15, Redis 6        |
| **Frontend**     | Next.js 16, React 19, Tailwind CSS 4, Shadcn/Radix, Zustand  |
| **Xác thực**     | JWT + Passport (API), NextAuth (Web)                          |
| **Đa ngôn ngữ**  | next-intl (Tiếng Việt, Tiếng Anh)                            |
| **Thời gian thực** | Socket.io                                                  |
| **Monorepo**     | Turborepo, pnpm workspaces                                    |

## Tính Năng

- **Xác thực** — Đăng ký, đăng nhập, phiên dựa trên JWT, phân quyền theo vai trò (Học viên / Giảng viên / Quản trị viên)
- **Quản lý khóa học** — Tạo, xuất bản, lưu trữ khóa học với danh mục, chương và bài học
- **Ghi danh & Tiến độ** — Ghi danh khóa học, theo dõi tiến độ hoàn thành bài học
- **Đánh giá & Xếp hạng** — Học viên có thể đánh giá và xếp hạng khóa học
- **Chứng chỉ** — Tự động cấp chứng chỉ khi hoàn thành khóa học
- **Thông báo** — Thông báo thời gian thực qua WebSocket
- **Bảng điều khiển** — Thống kê cho Quản trị viên, Giảng viên và Học viên
- **Trang quản trị** — Quản lý người dùng, danh mục, cài đặt hệ thống

## Cấu Trúc Dự Án

```
├── apps/
│   ├── api/                        # Backend NestJS (Clean Architecture)
│   └── web/                        # Frontend Next.js
├── packages/
│   ├── kernel/                     # Thư viện backend dùng chung
│   │   ├── common/                 #   Entity cơ sở, DTO, tiện ích
│   │   ├── fastify/                #   Fastify adapter & plugin
│   │   ├── logger/                 #   Logger tùy chỉnh
│   │   └── health/                 #   Module kiểm tra sức khỏe
│   ├── types/                      # TypeScript types & DTO dùng chung
│   ├── ui/                         # UI components dùng chung (Shadcn/Radix)
│   ├── eslint-config/              # Cấu hình ESLint dùng chung
│   └── typescript-config/          # Cấu hình tsconfig dùng chung
├── docker/                         # Docker Compose (PostgreSQL + Redis)
└── turbo.json                      # Cấu hình pipeline Turborepo
```

### Kiến Trúc API (Clean / Hexagonal)

```
infrastructure/  →  domain/  →  application/
  Controllers         Ports       Use Cases
  DTOs                Exceptions  Contracts (Symbol-based DI)
  Entities            Business    Implementations
  Repositories        Logic
```

## Bắt Đầu

### Yêu Cầu

- **Node.js** >= 22
- **pnpm** (phiên bản mới nhất)
- **Docker** & **Docker Compose**

### 1. Clone & Cài Đặt

```bash
git clone <repo-url>
cd EAce-learning
pnpm install
```

### 2. Khởi Động Hạ Tầng

```bash
cd docker
cp .env.example .env    # Điều chỉnh thông tin nếu cần
docker-compose up -d
cd ..
```

Lệnh trên sẽ khởi động **PostgreSQL** (cổng 5432) và **Redis** (cổng 6379).

### 3. Cấu Hình Môi Trường

Tạo file `apps/api/.env` với nội dung:

```env
PORT=8000
DATABASE_URI=postgresql://postgres:password@localhost:5432/eacelearning
REDIS_URI=redis://:changeme_redis@localhost:6379
JWT_SECRET=khoa-bi-mat-cua-ban-it-nhat-32-ky-tu
JWT_EXPIRES_IN=3600
```

### 4. Chạy Máy Chủ Phát Triển

```bash
# Chạy tất cả
pnpm dev

# Hoặc chạy riêng lẻ
pnpm --filter api dev     # API tại http://localhost:8000
pnpm --filter web dev     # Web tại http://localhost:3000
```

## Các Lệnh Thường Dùng

| Lệnh                             | Mô tả                                |
| --------------------------------- | ------------------------------------- |
| `pnpm dev`                        | Chạy tất cả app ở chế độ phát triển  |
| `pnpm build`                      | Build tất cả packages                |
| `pnpm lint`                       | Lint tất cả packages                 |
| `pnpm format`                     | Format code với Prettier             |
| `pnpm typecheck`                  | Kiểm tra kiểu tất cả packages       |
| `pnpm --filter api test`          | Chạy unit test API                   |
| `pnpm --filter api test:e2e`      | Chạy E2E test API                    |
| `pnpm --filter api test:cov`      | Chạy test API với báo cáo coverage   |

## Giấy Phép

Bảo lưu mọi quyền.
