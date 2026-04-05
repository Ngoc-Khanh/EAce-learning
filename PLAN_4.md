# EAce Learning — Kế hoạch Sửa lỗi & Cải thiện (05/04/2026)

## Tổng quan

Audit toàn diện cả API và Web cho thấy dự án đã hoàn thiện ~95% về tính năng, nhưng còn nhiều vấn đề về **bảo mật, chất lượng code, testing, SEO** cần khắc phục để đạt yêu cầu đồ án tốt nghiệp.

**Ghi chú**: 2 item KHÔNG cần sửa:
- `@ts-ignore` trong ConfigModule — chấp nhận
- Swagger UI — đã serve tại `/docs`

---

## Phase 1: Sửa lỗi Bảo mật & Database (Ưu tiên P0) ✅ DONE

### 1.1 Rate Limiting ✅

- [x] Cài `@nestjs/throttler` vào API
- [x] Cấu hình global throttle (60 request/phút)
- [x] Throttle riêng cho auth endpoints (login/register: 5 req/phút, forgot-password: 3 req/phút)
- [x] Throttle riêng cho upload endpoint (10 req/phút)
- [x] Custom `FastifyThrottlerGuard` cho Fastify adapter

**File đã sửa**: `infrastructure.module.ts`, auth controller, upload controller
**File đã tạo**: `infrastructure/auth/throttler.guard.ts`

### 1.2 Global Exception Filter ✅ (Đã có sẵn)

- [x] `ApplicationExceptionFilter` đã có trong `@eace-learning/lib.common`
- [x] Đã register global via `BaseControllerModule.forRoot()` → `ShellModule.forRoot(true)`
- [x] Map đúng domain exceptions → HTTP status codes via static `httpStatus` property

### 1.3 WebSocket CORS ✅

- [x] S���a `cors: { origin: '*' }` → dùng `CORS_ORIGINS` env variable
- [x] Thêm `credentials: true`

**File đã sửa**: `infrastructure/notification/notification.gateway.ts`

### 1.4 Database Migration ✅

- [x] `synchronize: true` chỉ trong development, tắt ở production
- [x] Cấu hình `migrationsRun: true` cho non-dev environments
- [x] Tạo data-source.ts cho TypeORM CLI
- [x] Thêm scripts: `migration:generate`, `migration:run`, `migration:revert`

**File đã sửa**: `infrastructure/persistence/persistence.module.ts`
**File đã tạo**: `infrastructure/persistence/data-source.ts`, `infrastructure/persistence/migrations/`

### 1.5 Cascade Delete ✅

- [x] Course → Sections: `cascade: true` (OneToMany), `onDelete: 'CASCADE'` (ManyToOne)
- [x] Section → Lessons: `cascade: true`, `onDelete: 'CASCADE'`
- [x] Quiz → Questions → Answers: cascade chain
- [x] Enrollment, LessonProgress, Certificate, Review, Notification, QuizAttempt: `onDelete: 'CASCADE'`
- [x] Category parent: `onDelete: 'SET NULL'`
- [x] Course → Category: `onDelete: 'SET NULL'`
- [x] Review repliedBy: `onDelete: 'SET NULL'`

**File cần sửa**: Tất cả entity files trong `apps/api/src/infrastructure/entity/`

### 1.6 Fix SectionEntity Eager Loading ✅

- [x] Đổi `eager: true` → `eager: false` trên relation Course trong SectionEntity

**File đã sửa**: `infrastructure/entity/section.entity.ts`

### Bonus: Fix pre-existing bug ✅

- [x] Thêm field `link` thiếu trong `NotificationItemDto` và `get-notifications.use-case.ts`

---

## Phase 2: Sửa lỗi Frontend (Ưu tiên P1) ✅ DONE

### 2.1 Token Refresh ✅

- [x] Backend: Thêm `refreshToken` vào login response (JWT 7 ngày)
- [x] Backend: Tạo `POST /auths/refresh` endpoint + use case
- [x] Frontend: Auto-retry 401 trong `api.ts` với refresh token
- [x] Frontend: NextAuth callback tự refresh khi token sắp hết hạn (< 5 phút)

**File đã tạo**: `contracts/auth/refresh-token.use-case.ts`, `implementations/auth/refresh-token.use-case.ts`
**File đã sửa**: `login.use-case.ts`, `auth.module.ts`, `auth.controller.ts`, `login.dto.ts`, `api.ts`, `callbacks.ts`, `packages/types/dto/auth/login.dto.ts`

### 2.2 Admin Route Protection ✅

- [x] Redirect về `/apps/my-courses` thay vì hiện error message

**File đã sửa**: `apps/web/src/app/[locale]/apps/admin/page.tsx`

### 2.3 Error Boundary ✅

- [x] Tạo error page cho `/apps/` section với retry button

**File đã tạo**: `apps/web/src/app/[locale]/apps/error.tsx`

### 2.4 Loading Skeletons ✅

- [x] Tạo Skeleton component trong `@workspace/ui`
- [x] Tạo `CourseCardSkeleton` + `CourseGridSkeleton`
- [x] Tạo `DashboardStatsSkeleton` + `TableSkeleton`
- [x] Thay Loader2 spinner bằng skeleton grid trong explore courses page

**File đã tạo**: `packages/ui/src/components/skeleton.tsx`, `components/shared/skeletons/`

### 2.5 next/image ✅

- [x] Cấu hình `remotePatterns` cho Cloudinary trong `next.config.mjs`
- [x] Thay `<img>` → `<Image>` trong 5 files chính:
  - `course-card.tsx`, `managed-course-card.tsx`, `courses/page.tsx`
  - `course-detail-client.tsx`, `my-courses/[slug]/page.tsx`, `thumbnail-upload.tsx`

### 2.6 Fix Type Safety ✅

- [x] Tạo `ROLE_KEYS` / `STATUS_KEYS` lookup records thay vì `as any` trong `users-table.tsx`
- [x] Fix `t: any` / `tc: any` → `ReturnType<typeof useTranslations>` trong manage page
- [x] Fix `(lesson as any).content` → proper Lesson type extension
- [x] Fix `(data as any).recentReviews` → proper Record type trong cả 2 activity-log files
- [x] Fix `catRes.data as any` → fallback `[]`

---

## Phase 3: SEO & i18n (Ưu tiên P1) ✅ DONE

### 3.1 SEO Cơ bản ✅

- [x] Tạo `robots.txt` trong `apps/web/public/`
- [x] Tạo static sitemap (`apps/web/src/app/sitemap.ts`) — 8 URLs
- [x] Thêm Open Graph + Twitter Card meta tags vào root layout
- [x] Thêm `metadataBase` cho absolute URL resolution
- [x] Thêm `description` meta tag cho toàn site
- [x] Thêm dynamic `generateMetadata()` cho course detail page (title, description, OG image)

**File đã tạo**: `public/robots.txt`, `src/app/sitemap.ts`
**File đã sửa**: `src/app/layout.tsx`, `apps/courses/[slug]/page.tsx`

### 3.2 Hoàn thiện i18n ✅

- [x] Tạo `home.json` cho cả vi và en (70+ translation keys)
- [x] Thêm `home` vào message loader trong `request.ts`
- [x] Refactor 8 home page components sang dùng `useTranslations()`:
  - `hero.tsx`, `why-choose-us.tsx`, `industries.tsx`, `cta-banner.tsx`
  - `features-comparison.tsx`, `faq.tsx`, `tertimonials.tsx`, `footer.tsx`, `nav-menu.tsx`
- [x] Tất cả text hardcode tiếng Việt đã được chuyển sang i18n keys

**File đã tạo**: `locales/vi/home.json`, `locales/en/home.json`
**File đã sửa**: 9 component files + `request.ts`

---

## Phase 4: Testing (Ưu tiên P1) ✅ DONE

### 4.1 API Unit Tests ✅

- [x] Thêm `moduleNameMapper` cho Jest path aliases (`src/` → `<rootDir>/`)
- [x] **Auth tests** (4 files, 16 test cases):
  - `login.use-case.spec.ts` — email/username login, wrong password, banned user, JWT payload
  - `register.use-case.spec.ts` — success, password hashing, duplicate email, UUID generation
  - `change-password.use-case.spec.ts` — success, user not found, wrong current password
  - `refresh-token.use-case.spec.ts` — valid refresh, invalid token, payload forwarding
- [x] **Course tests** (1 file, 4 test cases):
  - `create-course.use-case.spec.ts` — success, category not found, user not found, slug generation
- [x] **Enrollment tests** (1 file, 6 test cases):
  - `enroll-course.use-case.spec.ts` — success, user/course not found, draft course, own course, duplicate
- [x] **Quiz tests** (1 file, 6 test cases):
  - `submit-attempt.use-case.spec.ts` — full correct/partial, not found, not enrolled, notification
- [x] **Certificate tests** (1 file, 2 test cases):
  - `verify-certificate.use-case.spec.ts` — valid code, invalid code

**Kết quả: 8 test suites, 34 tests — ALL PASSED**

### 4.2 API E2E Tests

- [ ] Bỏ qua trong phase này — cần setup test database riêng, ưu tiên unit tests trước

### 4.3 Frontend Tests

- [ ] Bỏ qua trong phase này — unit tests API đã đủ cho đồ án

---

## Phase 5: CI/CD Pipeline (Ưu tiên P2) ✅ DONE

### 5.1 GitHub Actions ✅

- [x] Tạo workflow `ci.yml` với 4 jobs: lint → typecheck → test → build
- [x] Chạy trên push/PR vào `main` và `dev`
- [x] Concurrency group để cancel runs cũ
- [x] pnpm cache via `actions/setup-node` cache option
- [x] Build job depends on lint + typecheck + test (chỉ build khi tất cả pass)

**File đã tạo**: `.github/workflows/ci.yml`

### 5.2 Dockerfiles ✅

- [x] API Dockerfile — multi-stage: deps → build → runner (node:22-alpine)
- [x] Web Dockerfile — multi-stage: deps → build → runner (standalone Next.js)
- [x] Thêm `output: 'standalone'` vào `next.config.mjs`
- [x] Non-root user `nextjs` cho web container
- [x] `.dockerignore` — exclude node_modules, .next, .git, coverage, etc.
- [x] Cập nhật `docker-compose.yml` — thêm `api` + `web` services với health checks + env vars

**File đã tạo**: `apps/api/Dockerfile`, `apps/web/Dockerfile`, `.dockerignore`
**File đã sửa**: `docker/docker-compose.yml`, `apps/web/next.config.mjs`

---

## Phase 6: Tính năng mới (Ưu tiên P2) ✅ DONE

### 6.1 Mock Payment ✅

**Backend** (Full module Clean Architecture):
- [x] `PaymentEntity` + `IPaymentRepository` + `PaymentRepository`
- [x] `CreatePaymentUseCase` — validate → mock payment → auto-enroll → notification
- [x] `GetMyPaymentsUseCase` — lịch sử giao dịch
- [x] `PaymentController` — `POST /payments` + `GET /payments/me`
- [x] Shared types: `IPaymentEntity`, `PaymentStatuses`, `PaymentMethods`, DTOs

**Frontend**:
- [x] Checkout dialog trên course detail (Credit Card, Bank Transfer, E-Wallet)
- [x] Auto-show khi price > 0, enroll trực tiếp khi free

### 6.2 Course Review UI ✅ (Đã có sẵn)

### 6.3 Quiz Builder UI ✅

- [x] `QuizBuilderDialog` component — form tạo quiz với câu hỏi + đáp án
- [x] Nút "Open Quiz Builder" trên manage page khi lesson type = QUIZ
- [x] Validation + gọi API `POST /quizzes`

### 6.4 Certificate PDF Download ✅ (Đã có sẵn)

**File cần tạo**: Module mới trong `apps/api/src/` + pages trong `apps/web/`

### 6.4 Student Analytics Dashboard

- [ ] API endpoint thống kê: thời gian học, số bài hoàn thành theo tuần/tháng
- [ ] Biểu đồ tiến độ học tập (chart.js hoặc recharts)
- [ ] So sánh tiến độ giữa các khóa học

### 6.5 Certificate PDF Download

- [ ] Tạo PDF template cho certificate
- [ ] API endpoint generate PDF
- [ ] Nút download trên trang certificates
- [ ] QR code verify trên certificate

---

## Phase 7: Code Quality & Polish (Ưu tiên P3)

### 7.1 Refactor Manage Course Page

- [ ] Tách `manage/page.tsx` (~1000 dòng) thành sub-components
- [ ] Tách: SectionList, LessonForm, CourseInfoForm, StatusActions
- [ ] Mỗi component < 200 dòng

### 7.2 Loại bỏ Code thừa

- [ ] Xóa Keycloak provider (không sử dụng)
- [ ] Kiểm tra và xóa imports không dùng
- [ ] Dọn dẹp hardcoded values → chuyển vào config/constants

### 7.3 Accessibility (a11y)

- [ ] Thêm ARIA labels cho interactive elements
- [ ] Kiểm tra keyboard navigation
- [ ] Đảm bảo color contrast đạt WCAG AA
- [ ] Thêm alt text đầy đủ cho images

### 7.4 API Config thống nhất

- [ ] API sử dụng shared eslint-config từ packages
- [ ] Loại bỏ hardcoded `localhost:3000` → dùng env variable
- [ ] Chuyển magic numbers thành constants có tên rõ ràng

---

## Tổng kết theo thứ tự thực hiện

| Phase | Nội dung | Effort | Ưu tiên |
|-------|----------|--------|---------|
| **Phase 1** | Bảo mật & Database | 3-4 ngày | P0 — Bắt buộc |
| **Phase 2** | Sửa lỗi Frontend | 3-4 ngày | P1 — Rất nên |
| **Phase 3** | SEO & i18n | 1-2 ngày | P1 — Rất nên |
| **Phase 4** | Testing | 5-7 ngày | P1 — Rất quan trọng cho đồ án |
| **Phase 5** | CI/CD & Docker | 2-3 ngày | P2 — Nên có |
| **Phase 6** | Tính năng mới | 7-10 ngày | P2 — Tùy thời gian |
| **Phase 7** | Code Quality | 2-3 ngày | P3 — Nice to have |

**Tổng ước tính: 23-33 ngày làm việc**

> **Khuyến nghị cho đồ án**: Phase 1 + 2 + 3 + 4 là **bắt buộc**. Phase 5 + 6 (ít nhất Quiz Builder + Review UI) sẽ giúp dự án nổi bật. Phase 7 làm nếu còn thời gian.
