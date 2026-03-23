<div align="center">

# EAce Learning

**Nền tảng học trực tuyến full-stack hiện đại với NestJS và Next.js**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-6-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.8-EF4444?logo=turborepo&logoColor=white)](https://turbo.build/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Tiếng Việt** | **[English](README.md)**

</div>

---

## Tổng Quan

EAce Learning là nền tảng học trực tuyến toàn diện, cho phép giảng viên tạo và quản lý khóa học, học viên ghi danh, học tập, làm bài kiểm tra và nhận chứng chỉ. Được xây dựng theo mô hình monorepo với nguyên tắc kiến trúc sạch (Clean Architecture), hệ thống hỗ trợ thông báo thời gian thực, đa ngôn ngữ và phân quyền theo vai trò.

### Điểm Nổi Bật

- **3 Vai Trò** - Học viên, Giảng viên, Quản trị viên với bảng điều khiển riêng
- **Quản Lý Khóa Học** - Tạo khóa học với chương, bài học (video/văn bản) và bài kiểm tra
- **Trải Nghiệm Học Tập** - Trình phát bài học với theo dõi tiến độ, chấm điểm tự động
- **Chứng Chỉ** - Tự động tạo chứng chỉ PDF với xác minh công khai
- **Thời Gian Thực** - Thông báo qua WebSocket bằng Socket.io
- **Đa Ngôn Ngữ** - Hỗ trợ Tiếng Việt và Tiếng Anh
- **Giao Diện Sáng/Tối** - Hỗ trợ chuyển đổi giao diện chỉ với một click

---

## Tính Năng

### Dành Cho Học Viên

| Tính Năng | Mô Tả |
|-----------|-------|
| **Duyệt Khóa Học** | Tìm kiếm, lọc theo danh mục/trình độ/giá, sắp xếp theo đánh giá |
| **Ghi Danh** | Ghi danh một click với theo dõi tiến độ khóa học |
| **Trình Phát Bài Học** | Trình phát video (YouTube) và trình xem nội dung văn bản |
| **Bài Kiểm Tra** | Bài kiểm tra chấm điểm tự động với lịch sử làm bài và theo dõi điểm |
| **Theo Dõi Tiến Độ** | Theo dõi hoàn thành từng bài học với thanh tiến trình khóa học |
| **Chứng Chỉ** | Tự động tạo chứng chỉ PDF khi hoàn thành khóa học |
| **Đánh Giá** | Đánh giá và nhận xét khóa học đã hoàn thành (1-5 sao) |
| **Thông Báo** | Thông báo thời gian thực cho ghi danh, kết quả kiểm tra, chứng chỉ |
| **Bảng Điều Khiển** | Thống kê cá nhân - khóa học đã ghi danh, đang học, đã hoàn thành |

### Dành Cho Giảng Viên

| Tính Năng | Mô Tả |
|-----------|-------|
| **Tạo Khóa Học** | Tạo khóa học với chương, bài học và bài kiểm tra |
| **Loại Nội Dung** | Bài học video (URL YouTube) và bài học văn bản |
| **Tạo Bài Kiểm Tra** | Tạo bài kiểm tra với câu hỏi một/nhiều lựa chọn |
| **Sắp Xếp Lại** | Sắp xếp lại chương và bài học trong khóa học |
| **Quy Trình Trạng Thái** | Nháp -> Xuất Bản -> Lưu Trữ |
| **Bảng Điều Khiển** | Thống kê - tổng khóa học, học viên, lượt ghi danh |

### Dành Cho Quản Trị Viên

| Tính Năng | Mô Tả |
|-----------|-------|
| **Quản Lý Người Dùng** | Xem tất cả người dùng, thay đổi vai trò, cấm/kích hoạt tài khoản |
| **Quản Lý Danh Mục** | CRUD danh mục với phân cấp cha-con |
| **Bảng Điều Khiển** | Thống kê toàn nền tảng - người dùng, khóa học, lượt ghi danh |

---

## Công Nghệ Sử Dụng

### Backend (`apps/api`)

| Công Nghệ | Mục Đích |
|-----------|----------|
| **NestJS 11** + **Fastify 5** | Framework API với HTTP server hiệu suất cao |
| **TypeORM** + **PostgreSQL 15** | ORM và cơ sở dữ liệu quan hệ |
| **Redis 6** | Tầng cache |
| **Passport + JWT** | Xác thực và phân quyền |
| **Argon2** | Mã hóa mật khẩu |
| **Socket.io** | Thông báo thời gian thực qua WebSocket |
| **Cloudinary** | Tải lên và lưu trữ hình ảnh/video |
| **Nodemailer** | Email giao dịch (chào mừng, đặt lại mật khẩu, chứng chỉ) |
| **PDFKit** | Tạo chứng chỉ PDF |
| **Swagger/Scalar** | Tài liệu API tự động |
| **Joi** | Xác thực cấu hình môi trường khi khởi động |

### Frontend (`apps/web`)

| Công Nghệ | Mục Đích |
|-----------|----------|
| **Next.js 16** + **React 19** | Framework React full-stack với App Router |
| **NextAuth** | Xác thực phía client |
| **next-intl** | Đa ngôn ngữ (vi, en) |
| **Tailwind CSS 4** | Styling theo kiểu utility-first |
| **Shadcn/Radix UI** | Thư viện component hỗ trợ accessibility |
| **Zustand** | Quản lý state nhẹ |
| **React Query** | Quản lý server state và lấy dữ liệu |
| **react-hook-form + Zod** | Xử lý form với xác thực schema |
| **Socket.io Client** | Cập nhật thông báo thời gian thực |
| **next-themes** | Hỗ trợ chế độ Sáng/Tối |
| **Lucide React** | Thư viện icon |

### Hạ Tầng

| Công Nghệ | Mục Đích |
|-----------|----------|
| **Turborepo** | Điều phối build monorepo với caching |
| **pnpm** | Trình quản lý package nhanh, tiết kiệm dung lượng |
| **Docker Compose** | Dịch vụ phát triển cục bộ (PostgreSQL + Redis) |
| **SWC** | Biên dịch TypeScript nhanh cho API |
| **Turbopack** | Bundler nhanh cho Next.js khi phát triển |

---

## Kiến Trúc

### Cấu Trúc Monorepo

```
eace-learning/
├── apps/
│   ├── api/                          # Backend NestJS
│   └── web/                          # Frontend Next.js
├── packages/
│   ├── kernel/                       # Thư viện backend dùng chung
│   │   ├── common/                   #   Entity cơ sở, DTO, tiện ích
│   │   ├── fastify/                  #   Fastify adapter & plugin
│   │   ├── logger/                   #   Ghi log có cấu trúc
│   │   ├── health/                   #   Endpoint kiểm tra sức khỏe
│   │   └── @template/                #   Template cho package kernel mới
│   ├── types/                        # TypeScript types & DTO dùng chung
│   ├── ui/                           # UI component dùng chung (Shadcn/Radix)
│   ├── eslint-config/                # Cấu hình ESLint flat dùng chung
│   └── typescript-config/            # Cấu hình tsconfig dùng chung
├── docker/                           # Docker Compose (PostgreSQL + Redis)
└── turbo.json                        # Cấu hình pipeline Turborepo
```

### API - Kiến Trúc Clean / Hexagonal

Backend tuân thủ phân tách tầng nghiêm ngặt với đảo ngược phụ thuộc:

```
┌─────────────────────────────────────────────────────────────┐
│  Infrastructure (Hạ Tầng)                                    │
│  Controller, DTO, TypeORM Entity & Repository                │
│  Config (Joi), Dịch vụ ngoài (Email, Upload, WebSocket)      │
├─────────────────────────────────────────────────────────────┤
│  Application (Ứng Dụng)                                      │
│  Use Case (55+), Contract DI dựa trên Symbol                 │
├─────────────────────────────────────────────────────────────┤
│  Domain (Miền)                                               │
│  Quy tắc nghiệp vụ, Giao diện Port, Ngoại lệ Domain        │
│  (Không phụ thuộc framework)                                 │
└─────────────────────────────────────────────────────────────┘
```

**Các pattern chính:**

- **Dependency Injection dựa trên Symbol** - Giao diện use case định nghĩa dạng `Symbol('IFooUseCase')` trong `application/contracts/`, ràng buộc qua provider của NestJS module
- **Entity Mixin Pattern** - Entity kết hợp các hành vi cơ bản bằng `ts-mixer` (`PostgresBaseEntity`, `PostgresDistributedEntity`, `PostgresAuditableEntity`)
- **Port/Adapter Pattern** - Domain định nghĩa giao diện port (`IEmailService`, `IUploadService`, `INotificationService`), infrastructure cung cấp các implementation

### Kiến Trúc Frontend

```
apps/web/src/
├── app/[locale]/                     # Next.js App Router (định tuyến đa ngôn ngữ)
│   ├── (auth)/                       #   Đăng nhập, Đăng ký, Quên mật khẩu
│   ├── apps/                         #   Các trang đã xác thực
│   │   ├── courses/                  #     Duyệt & Chi tiết khóa học
│   │   │   └── [slug]/learn/        #     Trình phát bài học (video/văn bản/kiểm tra)
│   │   ├── my-courses/               #     Khóa học đã ghi danh/đã tạo
│   │   │   └── [slug]/manage/       #     Quản lý nội dung khóa học
│   │   ├── dashboard/                #     Bảng điều khiển theo vai trò
│   │   ├── admin/                    #     Trang quản trị & quản lý người dùng
│   │   ├── certificates/             #     Danh sách, Tải xuống, Xác minh công khai
│   │   ├── notifications/            #     Thông báo thời gian thực
│   │   ├── profile/                  #     Hồ sơ người dùng & avatar
│   │   └── settings/                 #     Cài đặt giao diện & ngôn ngữ
│   └── page.tsx                      #   Trang chủ
├── components/                       # UI component tái sử dụng
├── lib/
│   ├── hooks/                        #   Custom hook (useSocket, v.v.)
│   ├── services/                     #   API client có kiểu dữ liệu
│   ├── i18n/locales/                 #   File ngôn ngữ (en, vi)
│   └── stores/                       #   Zustand store
└── types/                            # Kiểu dữ liệu riêng frontend
```

---

## Trang & Đường Dẫn

### Trang Công Khai

| Đường Dẫn | Mô Tả |
|-----------|-------|
| `/` | Trang chủ - Hero, Tại sao chọn chúng tôi, Ngành nghề, Tính năng, FAQ, Nhận xét |
| `/login` | Đăng nhập bằng email/mật khẩu |
| `/register` | Đăng ký với lựa chọn vai trò (Học viên/Giảng viên) |
| `/forgot-password` | Đặt lại mật khẩu qua email |
| `/certificates/verify` | Xác minh chứng chỉ công khai bằng mã |

### Trang Học Viên

| Đường Dẫn | Mô Tả |
|-----------|-------|
| `/courses` | Duyệt khóa học với tìm kiếm, bộ lọc (danh mục, trình độ, giá), phân trang |
| `/courses/:slug` | Chi tiết khóa học - chương, bài học, đánh giá, nút ghi danh |
| `/courses/:slug/learn/:lessonId` | Trình phát bài học - nội dung video/văn bản, kiểm tra, theo dõi tiến độ |
| `/my-courses` | Danh sách khóa học đã ghi danh với thanh tiến trình |
| `/dashboard` | Thống kê học tập cá nhân |
| `/certificates` | Chứng chỉ đã nhận với tải xuống PDF |
| `/notifications` | Nguồn cấp thông báo thời gian thực |
| `/profile` | Chỉnh sửa hồ sơ, tải lên avatar |
| `/settings` | Cài đặt giao diện và ngôn ngữ |

### Trang Giảng Viên

| Đường Dẫn | Mô Tả |
|-----------|-------|
| `/my-courses` | Danh sách khóa học đã tạo |
| `/my-courses/:slug/manage` | Quản lý chương, bài học, bài kiểm tra - thêm, sửa, sắp xếp |
| `/dashboard` | Thống kê giảng dạy - khóa học, học viên, lượt ghi danh |

### Trang Quản Trị Viên

| Đường Dẫn | Mô Tả |
|-----------|-------|
| `/admin` | Tổng quan quản trị với hành động nhanh |
| `/admin/users` | Bảng quản lý người dùng - vai trò, trạng thái, bộ lọc |
| `/dashboard` | Thống kê toàn nền tảng |

---

## API Endpoint

Tất cả endpoint có tiền tố `/api/eace-learning/`.

| Module | Endpoint | Phương Thức | Xác Thực |
|--------|----------|-------------|----------|
| **Xác Thực** | `/auths` | `POST register` `POST login` `PATCH change-password` `POST forgot-password` `POST reset-password` `GET profile` | Hỗn hợp |
| **Khóa Học** | `/courses` | `GET danh sách` `GET /:slug` `POST tạo` `PATCH /:slug` `PATCH /:slug/status` `DELETE /:slug` | Hỗn hợp |
| **Danh Mục** | `/categories` | `GET tất cả` `POST tạo` `PATCH /:id` `DELETE /:id` | Admin |
| **Chương** | `/sections` | `POST tạo` `PATCH /:id` `DELETE /:id` `PUT sắp xếp` | Giảng viên |
| **Bài Học** | `/lessons` | `GET nội dung` `GET /:id` `POST tạo` `PATCH /:id` `DELETE /:id` `PUT sắp xếp` | Hỗn hợp |
| **Ghi Danh** | `/enrollments` | `POST ghi danh` `GET my-courses` `PATCH /:id/status` | Học viên |
| **Tiến Độ** | `/progress` | `POST hoàn thành` `GET /courses/:id` `DELETE /courses/:id/reset` | Học viên |
| **Kiểm Tra** | `/quizzes` | `POST tạo` `GET /:id` `POST /:id/attempts` `GET /:id/attempts` `DELETE /:id` | Hỗn hợp |
| **Đánh Giá** | `/reviews` | `POST tạo` `GET /courses/:id` | Học viên |
| **Chứng Chỉ** | `/certificates` | `GET me` `GET verify/:code` `GET /:code/pdf` | Hỗn hợp |
| **Bảng Điều Khiển** | `/dashboard` | `GET admin` `GET instructor` `GET student` | Theo vai trò |
| **Người Dùng** | `/users` | `GET danh sách` `GET /me` `PATCH /me` `POST /me/avatar` `PATCH /:id/role` `PATCH /:id/status` | Hỗn hợp |
| **Thông Báo** | `/notifications` | `GET danh sách` `GET unread-count` `PATCH /:id/read` `PATCH read-all` | Xác thực |
| **Tải Lên** | `/upload` | `POST` | Xác thực |

---

## Sơ Đồ Cơ Sở Dữ Liệu

```
┌────────────┐     ┌────────────┐     ┌────────────┐     ┌────────────┐
│    User    │────<│   Course   │────<│  Section   │────<│   Lesson   │
│ Người dùng │     │  Khóa học  │     │   Chương   │     │   Bài học  │
└────────────┘     └────────────┘     └────────────┘     └────────────┘
      │                 │                   │                   │
      │                 │                   │                   │
      v                 v                   v                   v
┌────────────┐   ┌────────────┐     ┌────────────┐   ┌────────────────┐
│ Enrollment │   │   Review   │     │    Quiz    │   │ LessonProgress │
│  Ghi danh  │   │  Đánh giá  │     │  Kiểm tra  │   │ Tiến độ học tập│
└────────────┘   └────────────┘     └────────────┘   └────────────────┘
                                          │
                                          v
                                    ┌────────────┐     ┌────────────┐
                                    │  Question  │────<│   Answer   │
                                    │  Câu hỏi   │     │ Câu trả lời│
                                    └────────────┘     └────────────┘
                                          │
                                          v
┌────────────────┐                 ┌─────────────┐
│  Certificate   │                 │ QuizAttempt │
│   Chứng chỉ   │                 │ Lượt làm bài│
└────────────────┘                 └─────────────┘

┌────────────┐     ┌────────────────┐
│  Category  │     │  Notification  │
│  Danh mục  │     │   Thông báo    │
└────────────┘     └────────────────┘
```

**14 entity** sử dụng UUID làm định danh toàn cục (`PostgresDistributedEntity` mixin) cho tham chiếu bên ngoài và ID tự tăng cho quan hệ nội bộ.

---

## Bắt Đầu

### Yêu Cầu

- **Node.js** >= 20
- **pnpm** 9.x (`corepack enable && corepack prepare pnpm@9.0.6 --activate`)
- **Docker** & **Docker Compose** (cho PostgreSQL và Redis)

### 1. Clone và cài đặt

```bash
git clone https://github.com/your-username/eace-learning.git
cd eace-learning
pnpm install
```

### 2. Khởi động hạ tầng

```bash
cd docker
cp .env.example .env    # Chỉnh sửa thông tin nếu cần
docker-compose up -d
cd ..
```

Lệnh trên sẽ khởi động:
- **PostgreSQL 15** trên cổng `5432`
- **Redis 6** trên cổng `6379`

### 3. Cấu hình môi trường

Tạo file `apps/api/.env`:

```env
# Máy chủ
PORT=8000

# Cơ sở dữ liệu
DATABASE_URI=postgresql://postgres:password@localhost:5432/eacelearning

# Redis
REDIS_URI=redis://:password@localhost:6379

# JWT
JWT_SECRET=khoa-bi-mat-cua-ban-it-nhat-32-ky-tu
JWT_EXPIRES_IN=3600

# Cloudinary (tải lên file)
CLOUDINARY_CLOUD_NAME=ten-cloud-cua-ban
CLOUDINARY_API_KEY=api-key-cua-ban
CLOUDINARY_API_SECRET=api-secret-cua-ban

# SMTP (email)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=email-cua-ban@gmail.com
SMTP_PASS=mat-khau-ung-dung
```

Tạo file `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=khoa-nextauth-cua-ban
```

### 4. Chạy máy chủ phát triển

```bash
# Chạy tất cả app cùng lúc
pnpm dev

# Hoặc chạy riêng lẻ
pnpm --filter api dev     # API tại http://localhost:8000
pnpm --filter web dev     # Web tại http://localhost:3000
```

### 5. Truy cập ứng dụng

| Dịch Vụ | URL |
|---------|-----|
| Ứng dụng Web | http://localhost:3000 |
| Máy chủ API | http://localhost:8000 |
| Tài liệu API (Swagger/Scalar) | http://localhost:8000/docs |

---

## Các Lệnh

### Root (qua Turborepo)

| Lệnh | Mô Tả |
|------|-------|
| `pnpm dev` | Chạy tất cả app ở chế độ phát triển |
| `pnpm build` | Build tất cả app và package |
| `pnpm lint` | Lint tất cả package |
| `pnpm format` | Format tất cả file với Prettier |
| `pnpm typecheck` | Kiểm tra kiểu tất cả package |

### API (`apps/api`)

| Lệnh | Mô Tả |
|------|-------|
| `pnpm --filter api dev` | Chạy API ở chế độ watch (SWC) |
| `pnpm --filter api test` | Chạy unit test (Jest) |
| `pnpm --filter api test:watch` | Jest chế độ watch |
| `pnpm --filter api test:e2e` | Test end-to-end |
| `pnpm --filter api test:cov` | Báo cáo độ phủ test |

### Web (`apps/web`)

| Lệnh | Mô Tả |
|------|-------|
| `pnpm --filter web dev` | Chạy Next.js dev với Turbopack |
| `pnpm --filter web build` | Build cho môi trường production |

---

## Các Package Dùng Chung

| Package | Scope | Mô Tả |
|---------|-------|-------|
| `kernel/common` | `@eace-learning/lib.common` | Entity cơ sở, response DTO, tiện ích (slugify, UUID) |
| `kernel/fastify` | `@eace-learning/lib.fastify` | Cấu hình Fastify adapter và plugin |
| `kernel/logger` | `@eace-learning/lib.logger` | Dịch vụ ghi log có cấu trúc |
| `kernel/health` | `@eace-learning/lib.health` | Module kiểm tra sức khỏe |
| `kernel/@template` | - | Template để tạo package kernel mới |
| `types` | `@eace-learning/lib.types` | TypeScript type, entity, DTO, enum dùng chung |
| `ui` | `@workspace/ui` | 23 Shadcn/Radix UI component |
| `eslint-config` | `@workspace/eslint-config` | Cấu hình ESLint flat dùng chung |
| `typescript-config` | `@workspace/typescript-config` | Cấu hình tsconfig dùng chung |

---

## Giấy Phép

Dự án này được cấp phép theo [Giấy phép MIT](./LICENSE).

**Bản quyền (c) 2026 Ngọc Khánh**
