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

## Phase 2: Sửa lỗi Frontend (Ưu tiên P1)

### 2.1 Token Refresh

- [ ] Implement refresh token logic trong `api.ts`
- [ ] Khi nhận 401 → thử refresh token trước khi sign out
- [ ] Queue các request đang pending trong khi refresh
- [ ] Cập nhật session với token mới

**File cần sửa**: `apps/web/src/lib/services/api.ts`, `apps/web/src/lib/auth/callbacks.ts`

### 2.2 Admin Route Protection

- [ ] Chuyển admin check vào middleware thay vì trong page component
- [ ] Redirect về trang chủ hoặc 404 thay vì hiện error message
- [ ] Áp dụng cho tất cả admin routes

**File cần sửa**: `apps/web/src/middleware.ts`, `apps/web/src/app/[locale]/apps/admin/`

### 2.3 Error Boundary

- [ ] Tạo global ErrorBoundary component
- [ ] Thêm fallback UI thân thiện cho lỗi không mong đợi
- [ ] Thêm error boundary cho các section quan trọng (dashboard, lesson player, quiz)

**File cần tạo**: `apps/web/src/components/shared/error-boundary.tsx`

### 2.4 Loading Skeletons

- [ ] Tạo skeleton components cho: CourseCard, Dashboard stats, Table rows
- [ ] Thay thế Loader2 spinner bằng skeleton ở các trang chính
- [ ] Áp dụng cho: explore courses, my courses, dashboard, admin

**File cần sửa**: Các page components trong `apps/web/src/app/[locale]/apps/`

### 2.5 Sử dụng next/image

- [ ] Thay tất cả `<img>` bằng `<Image>` từ `next/image`
- [ ] Cấu hình `remotePatterns` trong `next.config.mjs` cho Cloudinary domain
- [ ] Thêm width/height hoặc fill property cho responsive images

**File cần sửa**: Tất cả component dùng `<img>` tag

### 2.6 Fix Type Safety

- [ ] Loại bỏ `any` type cast trong dashboard components
- [ ] Tạo proper type cho translation keys
- [ ] Fix `t: any` và `tc: any` trong manage course page

**File cần sửa**: `apps/web/src/app/[locale]/apps/dashboard/_components/`, manage page

---

## Phase 3: SEO & i18n (Ưu tiên P1)

### 3.1 SEO Cơ bản

- [ ] Thêm `robots.txt` (file static trong `apps/web/public/`)
- [ ] Tạo dynamic sitemap (`apps/web/src/app/sitemap.ts`)
- [ ] Thêm Open Graph meta tags cho các trang chính
- [ ] Thêm dynamic metadata cho course detail pages (title, description, thumbnail)
- [ ] Thêm canonical URLs

**File cần tạo**: `apps/web/public/robots.txt`, `apps/web/src/app/sitemap.ts`
**File cần sửa**: Layout files, course detail page

### 3.2 Hoàn thiện i18n

- [ ] Chuyển tất cả text hardcode tiếng Việt trong home page sang i18n
- [ ] Thêm translation keys còn thiếu cho dashboard
- [ ] Thêm translation file cho admin section
- [ ] Kiểm tra và bổ sung các string chưa được dịch

**File cần sửa**: `apps/web/src/components/pages/home/`, translation files trong `apps/web/src/lib/i18n/locales/`

---

## Phase 4: Testing (Ưu tiên P1)

### 4.1 API Unit Tests

- [ ] Setup Jest config cho API (nếu chưa có)
- [ ] Test auth use cases: login, register, change-password (3 files)
- [ ] Test course use cases: create, update, get-courses (3 files)
- [ ] Test enrollment use cases: enroll, get-my-courses (2 files)
- [ ] Test quiz use cases: submit-quiz, get-quiz (2 files)
- [ ] Test certificate use cases: issue-certificate (1 file)
- [ ] Test lesson-progress use cases: complete-lesson (1 file)
- [ ] Mục tiêu: ít nhất **12-15 test files**, mỗi file 3-5 test cases

**File cần tạo**: `apps/api/src/application/implementations/**/*.spec.ts`

### 4.2 API E2E Tests

- [ ] Setup supertest + test database
- [ ] E2E test cho auth flow (register → login → protected route)
- [ ] E2E test cho course flow (create → publish → enroll → progress)
- [ ] E2E test cho quiz flow (get quiz → submit → check result)
- [ ] Mục tiêu: ít nhất **3-5 test files**

**File cần tạo**: `apps/api/test/`

### 4.3 Frontend Tests (Optional — nếu còn thời gian)

- [ ] Setup Vitest + React Testing Library
- [ ] Test LoginForm component
- [ ] Test CourseCard component
- [ ] Test API service layer (mock fetch)

---

## Phase 5: CI/CD Pipeline (Ưu tiên P2)

### 5.1 GitHub Actions

- [ ] Tạo workflow `ci.yml`: lint → typecheck → test → build
- [ ] Chạy trên mọi PR vào `main` và `dev`
- [ ] Cache pnpm store để tăng tốc
- [ ] Thêm badge CI status vào README

**File cần tạo**: `.github/workflows/ci.yml`

### 5.2 Dockerfile

- [ ] Tạo `Dockerfile` cho API (multi-stage build)
- [ ] Tạo `Dockerfile` cho Web (standalone Next.js output)
- [ ] Cập nhật `docker-compose.yml` để include cả API + Web
- [ ] Thêm `.dockerignore`

**File cần tạo**: `apps/api/Dockerfile`, `apps/web/Dockerfile`, `.dockerignore`

---

## Phase 6: Tính năng mới (Ưu tiên P2)

### 6.1 Quiz Builder UI

- [ ] Tạo trang/dialog tạo quiz mới trên manage course page
- [ ] Form thêm câu hỏi + đáp án (single/multiple choice)
- [ ] Preview quiz trước khi save
- [ ] Edit/Delete quiz đã tạo

**File cần tạo**: Components trong `apps/web/src/app/[locale]/apps/my-courses/[slug]/manage/`

### 6.2 Course Review UI

- [ ] Tạo form submit review (rating + comment) trên course detail
- [ ] Hiển thị danh sách reviews với pagination
- [ ] Instructor có thể reply review
- [ ] Không cho review nếu chưa enroll

**File cần sửa**: `apps/web/src/app/[locale]/apps/courses/[slug]/`

### 6.3 Payment Integration (VNPay hoặc Mock)

- [ ] Tạo module Payment trong API (entity, use case, controller)
- [ ] Tích hợp VNPay sandbox (hoặc mock payment flow)
- [ ] Trang checkout trên frontend
- [ ] Xác nhận thanh toán → auto enroll
- [ ] Lịch sử giao dịch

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
