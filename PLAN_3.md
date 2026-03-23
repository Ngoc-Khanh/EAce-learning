# EAce Learning — Đánh giá & Kế hoạch hoàn thiện (24/03/2026)

## Tổng quan đánh giá

So sánh PLAN_2.md với code thực tế: **hầu hết các item "còn thiếu" đã được implement**.

**Tiến độ tổng thể: ~97%** (tăng từ ~93%)

---

## Kết quả kiểm tra chi tiết

### Backend API — 14/14 Entities ✅

| Entity           | Entity file | Repository | Contracts | Implementation | Controller | DTOs |
| ---------------- | ----------- | ---------- | --------- | -------------- | ---------- | ---- |
| User             | ✅          | ✅         | ✅ (5)    | ✅ (5)         | ✅         | ✅   |
| Course           | ✅          | ✅         | ✅ (6)    | ✅ (6)         | ✅         | ✅   |
| Category         | ✅          | ✅         | ✅ (4)    | ✅ (4)         | ✅         | ✅   |
| Section          | ✅          | ✅         | ✅ (4)    | ✅ (4)         | ✅         | ✅   |
| Lesson           | ✅          | ✅         | ✅ (6)    | ✅ (6)         | ✅         | ✅   |
| Enrollment       | ✅          | ✅         | ✅ (3)    | ✅ (3)         | ✅         | ✅   |
| LessonProgress   | ✅          | ✅         | ✅ (3)    | ✅ (3)         | ✅         | ✅   |
| Quiz             | ✅          | ✅         | ✅ (5)    | ✅ (5)         | ✅         | ✅   |
| Question         | ✅          | ✅         | (via Quiz)| (via Quiz)     | (via Quiz) | ✅   |
| Answer           | ✅          | ✅         | (via Quiz)| (via Quiz)     | (via Quiz) | ✅   |
| QuizAttempt      | ✅          | ✅         | (via Quiz)| (via Quiz)     | (via Quiz) | ✅   |
| Review           | ✅          | ✅         | ✅ (2)    | ✅ (2)         | ✅         | ✅   |
| Certificate      | ✅          | ✅         | ✅ (3)    | ✅ (3)         | ✅         | ✅   |
| Notification     | ✅          | ✅         | ✅ (4)    | ✅ (4)         | ✅         | ✅   |

**Tổng: 15 controllers, 55+ use cases, đầy đủ DTOs & shared types**

### Backend Services ✅

| Service              | Port (Domain) | Implementation      | Trạng thái |
| -------------------- | -------------- | ------------------- | ---------- |
| Email (Nodemailer)   | ✅             | ✅ SMTP + templates | ✅ Done    |
| Upload (Cloudinary)  | ✅             | ✅ cloudinary.service | ✅ Done  |
| Notification (WS)    | ✅             | ✅ Socket.IO gateway | ✅ Done   |
| Auth (JWT)           | —              | ✅ Guards + Strategy | ✅ Done   |

### Backend — Items từ PLAN_2.md "còn thiếu" → Đã implement

| Item cũ                                          | Trạng thái | Bằng chứng                                              |
| ------------------------------------------------ | ---------- | ------------------------------------------------------- |
| Enrollment status management (pause/resume/drop) | ✅ Done    | `update-enrollment-status.use-case.ts` + controller      |
| Reset tiến độ học tập                             | ✅ Done    | `reset-progress.use-case.ts` + controller                |
| Tìm kiếm theo tên instructor                     | ✅ Done    | `get-courses.use-case.ts` line 64: ILIKE instructor name |
| Notification trigger khi tạo bài học mới          | ✅ Done    | `create-lesson.use-case.ts` line 85-101                  |

---

### Frontend — Inventory

| Trang / Feature                  | Route                                         | Trạng thái |
| -------------------------------- | --------------------------------------------- | ---------- |
| Landing page                     | `/[locale]/`                                  | ✅ Done    |
| Login                            | `/[locale]/(auth)/login`                      | ✅ Done    |
| Register                         | `/[locale]/(auth)/register`                   | ✅ Done    |
| Forgot password                  | `/[locale]/(auth)/forgot-password`            | ✅ Done    |
| Explore courses (search/filter)  | `/[locale]/apps/courses`                      | ✅ Done    |
| Course detail (SSR)              | `/[locale]/apps/courses/[slug]`               | ✅ Done    |
| Lesson player (video/text/quiz)  | `/[locale]/apps/courses/[slug]/learn/[id]`    | ✅ Done    |
| QuizPlayer component             | `_components/quiz-player.tsx`                 | ✅ Done    |
| My courses (student + instructor)| `/[locale]/apps/my-courses`                   | ✅ Done    |
| My course detail                 | `/[locale]/apps/my-courses/[slug]`            | ✅ Done    |
| Manage course (sections/lessons) | `/[locale]/apps/my-courses/[slug]/manage`     | ✅ Done    |
| Archive workflow UI              | Manage page line 320-353                      | ✅ Done    |
| Dashboard (admin/instructor)     | `/[locale]/apps/dashboard`                    | ✅ Done    |
| Student dashboard                | (via dashboard page, role-based)              | ✅ Done    |
| Admin panel                      | `/[locale]/apps/admin`                        | ✅ Done    |
| Admin users management           | `/[locale]/apps/admin/users`                  | ✅ Done    |
| Profile & settings               | `/[locale]/apps/profile`                      | ✅ Done    |
| Notifications (realtime)         | `/[locale]/apps/notifications`                | ✅ Done    |
| Certificates (list/download/verify) | `/[locale]/apps/certificates`              | ✅ Done    |
| Certificate verify (public)      | `/[locale]/apps/certificates/verify`          | ✅ Done    |
| Settings                         | `/[locale]/apps/settings`                     | ✅ Done    |

### Frontend — Shared Infrastructure

| Feature                | Trạng thái | Chi tiết                                  |
| ---------------------- | ---------- | ----------------------------------------- |
| i18n (Vi/En)           | ✅ Done    | next-intl, 4 namespace files mỗi locale   |
| Dark/Light theme       | ✅ Done    | next-themes + hotkey (D)                   |
| Auth (NextAuth)        | ✅ Done    | JWT + Credentials provider                 |
| API service layer      | ✅ Done    | Typed `api.get/post/patch/delete`          |
| Zustand stores (3)     | ✅ Done    | explore-courses, my-courses, notifications |
| WebSocket realtime     | ✅ Done    | Socket.IO + fallback polling               |
| Route protection       | ✅ Done    | Middleware guards (auth + locale)          |
| Shadcn/Radix UI        | ✅ Done    | Full component library                     |
| React Query            | ✅ Done    | With smart retry + stale time config       |

---

## Việc thực sự còn lại

### Ưu tiên CAO (cần cho đồ án hoàn chỉnh)

1. **Google OAuth** — *Bỏ qua theo yêu cầu*

### Ưu tiên TRUNG BÌNH (nâng cao chất lượng)

2. **Update/Edit course info UI** — Manage page chỉ có add section/lesson + status change, chưa có form edit title/description/thumbnail/price/category inline
3. **Delete section/lesson UI** — API có (DELETE endpoints), manage page chưa có nút delete
4. **Drag-and-drop reorder UI** — API reorder có, manage page chưa có drag handle thực sự (chỉ có icon GripVertical nhưng chưa wire)

### Ưu tiên THẤP (nice to have)

5. **Edit section title UI** — API PATCH có, chưa có inline edit trên manage page
6. **Edit lesson UI** — API PATCH có, chưa có edit form trên manage page
7. **Reset password page** — Forgot password page có, nhưng cần kiểm tra có trang nhập mật khẩu mới sau khi click link email không
8. **Typo fix**: `enrollment.repositort.ts` → `enrollment.repository.ts`
9. **Typo fix**: `lession-progress.entity.ts` → `lesson-progress.entity.ts` (packages/types)

---

## Tổng kết

| Hạng mục         | Đã có | Còn thiếu | % Hoàn thành |
| ----------------- | ----- | --------- | ------------ |
| Backend Entities  | 14/14 | 0         | 100%         |
| Backend APIs      | 55+   | 0         | 100%         |
| Backend Services  | 4/4   | 0         | 100%         |
| Frontend Pages    | 20+   | 0         | 100%         |
| Frontend CRUD UI  | ~85%  | Edit/Delete/Reorder UI | ~85% |
| Shared Types      | 100+  | 0         | 100%         |

**Backend: 100% hoàn thành** — Tất cả entities, use cases, controllers, DTOs, services đều đã implement.

**Frontend: ~95% hoàn thành** — Tất cả pages và major features đã có. Còn thiếu một số CRUD UI trên manage page (edit/delete section & lesson, drag reorder).

**Kết luận**: Dự án đã gần như hoàn chỉnh. Phần còn lại chủ yếu là polish UI trên manage page.
