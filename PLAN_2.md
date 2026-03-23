# EAce Learning — Kế hoạch phát triển đồ án (Cập nhật 23/03/2026)

## Tổng quan

Website học trực tuyến (E-Learning) với đầy đủ tính năng quản lý khóa học, bài học, kiểm tra và theo dõi tiến độ học tập.

**Tiến độ tổng thể: ~75%**

---

## Phase 1: Xác thực & Quản lý người dùng (~85%)

- [x] Entity `User` (username, email, password, firstName, lastName, avatar, role, status)
- [x] Đăng ký / Đăng nhập (email/username + password, Argon2 hash)
- [ ] OAuth Google (next-auth) — *hiện chỉ có Credentials provider, Keycloak provider đã setup nhưng chưa Google*
- [x] Phân quyền: **Student**, **Instructor**, **Admin** (enum UserRole)
- [x] Quản lý hồ sơ cá nhân (GET/PATCH `/users/me`)
- [ ] Avatar upload API — *UI sẵn, thiếu backend endpoint*
- [ ] Đổi mật khẩu — *UI form sẵn, thiếu backend API*
- [ ] Quên mật khẩu — *UI form sẵn, thiếu backend API + email service*
- [x] Guard & Decorator phân quyền (JwtAuthGuard, RolesGuard, @Roles, @CurrentUser, OptionalJwtAuthGuard)
- [x] Admin: Quản lý user (list, update role, update status)

---

## Phase 2: Khóa học & Danh mục (~85%)

- [x] Entity `Category` (name, slug, description, thumbnail, parentId)
- [x] Entity `Course` (title, slug, description, thumbnail, price, status, level, instructorId, categoryId)
- [x] CRUD danh mục cho Admin (Create, Read, Update, Delete)
- [x] Tạo khóa học cho Instructor (POST `/courses`)
- [ ] Cập nhật khóa học (Update course metadata: title, description, price, level) — *thiếu API + UI*
- [ ] Xóa khóa học — *thiếu API*
- [x] Trạng thái khóa học: Draft → Published → Archived (với validation chuyển trạng thái)
- [ ] Archive workflow UI — *API có nhưng chưa tích hợp vào manage page*
- [x] Trang danh sách khóa học (search, filter, pagination)
- [x] Trang chi tiết khóa học (SSR, sections, reviews, enrollment)
- [x] Admin: Quản lý danh mục (UI đầy đủ với dialog create/edit/delete)

---

## Phase 3: Nội dung bài học (~60%)

- [x] Entity `Section` (title, order, courseId)
- [x] Entity `Lesson` (title, type, content, videoUrl, duration, order, isFree, sectionId)
- [x] Tạo Section cho Instructor (POST `/sections`)
- [x] Tạo Lesson cho Instructor (POST `/lessons`)
- [ ] Cập nhật Section — *thiếu API*
- [ ] Xóa Section — *thiếu API*
- [ ] Cập nhật Lesson — *thiếu API*
- [ ] Xóa Lesson — *thiếu API*
- [ ] Sắp xếp lại thứ tự Section/Lesson (drag-and-drop) — *order field có, thiếu API reorder*
- [ ] Upload video / tài liệu (PDF) — *chỉ hỗ trợ nhập URL bên ngoài (YouTube)*
- [x] Trình phát video bài học (YouTube embed iframe)
- [x] Hiển thị nội dung văn bản (rich text, DOMPurify sanitized)
- [x] Lấy nội dung khóa học (GET `/courses/{slug}/content` — sections + lessons sorted)

---

## Phase 4: Đăng ký & Tiến độ học tập (~85%)

- [x] Entity `Enrollment` (userId, courseId, status: ACTIVE/PAUSED/COMPLETED/DROPPED)
- [x] Entity `LessonProgress` (userId, lessonId, completed, completedAt)
- [x] API đăng ký (enroll) khóa học (validation: published, không enroll khóa học của mình, không trùng)
- [x] Đánh dấu bài học đã hoàn thành (POST `/progress/complete`)
- [x] Thanh tiến độ (progress bar) — color-coded: đỏ → cam → xanh
- [x] Trang "Khóa học của tôi" (student: enrolled courses, instructor: created courses)
- [x] API lấy tiến độ (GET `/progress/courses/{courseGlobalId}`)
- [x] Tự động tạo Certificate + Notification khi hoàn thành 100%
- [ ] Quản lý trạng thái enrollment (pause/resume/drop) — *field có, thiếu API*
- [ ] Reset tiến độ — *thiếu API*

---

## Phase 5: Kiểm tra & Đánh giá (~0%) ⚠️ CHƯA IMPLEMENT

- [ ] Entity `Quiz` (title, courseId/sectionId, passingScore, timeLimit)
- [ ] Entity `Question` (content, type, quizId)
- [ ] Entity `Answer` (content, isCorrect, questionId)
- [ ] Entity `QuizAttempt` (userId, quizId, score, submittedAt)
- [ ] CRUD quiz cho Instructor
- [ ] Giao diện làm bài trắc nghiệm
- [ ] Chấm điểm tự động & hiển thị kết quả

> **Lưu ý:** `LessonTypes.QUIZ` enum đã define, `NotificationTypes.QUIZ_RESULT` đã có — chỉ thiếu toàn bộ backend entities, API, và frontend UI.

---

## Phase 6: Tìm kiếm, Lọc & Đánh giá khóa học (~90%)

- [x] Entity `Review` (userId, courseId, rating, comment) — validation: phải enrolled, không review khóa mình, 1 review/user/course
- [x] Tìm kiếm khóa học theo tên (ILIKE), danh mục, level
- [x] Bộ lọc: giá (min/max), rating tối thiểu, level, danh mục (multi-select)
- [x] Đánh giá sao (1-5) và viết nhận xét
- [x] Hiển thị rating trung bình trên card khóa học (batch query)
- [x] Pagination cho danh sách reviews
- [ ] Tìm kiếm theo tên instructor — *chưa hỗ trợ*

---

## Phase 7: Dashboard thống kê (~75%)

- [x] **Admin**: Tổng user, tổng khóa học, tổng enrollments, tổng reviews + biểu đồ (DonutChart user role, course status, top rated courses, recent enrollments)
- [x] **Instructor**: Tổng khóa học, tổng học viên, tổng reviews, rating TB + biểu đồ (EnrollmentChart 30 ngày, RatingRing distribution)
- [ ] **Student**: Khóa học đang học, tiến độ, điểm quiz — *chưa có student dashboard riêng*
- [x] Biểu đồ trực quan (EnrollmentChart, DonutChart, RatingRing, StatCard)

---

## Phase 8: Thông báo & Chứng chỉ (~80%)

- [x] Entity `Notification` (userId, title, message, read, type) — 6 types: SYSTEM, NEW_COURSE, COURSE_COMPLETED, CERTIFICATE_ISSUED, NEW_LESSON, QUIZ_RESULT
- [x] Entity `Certificate` (userId, courseId, code, issuedAt) — code format: `EACE-{YEAR}-{UUID8}`
- [x] Realtime notification qua WebSocket (Socket provider + hook)
- [x] Thông báo khi hoàn thành khóa học & cấp chứng chỉ
- [x] Tự động tạo certificate khi hoàn thành 100% khóa học
- [x] Mã xác thực certificate (public verify page, không cần auth)
- [x] UI: Trang notifications (paginated, mark read, type colors), notification bell
- [x] UI: Trang certificates (list, download, copy code)
- [ ] Tạo certificate dạng PDF — *hiện chỉ download text file*
- [ ] Thông báo khi có bài học mới — *notification type có, chưa trigger tự động*
- [ ] Thông báo kết quả quiz — *notification type có, Phase 5 chưa implement*

---

## Thiết kế Database

```
User ──< Enrollment >── Course ──< Section ──< Lesson
  │                        │                      │
  │                        ├──< Review            ├──< LessonProgress
  │                        │                      │
  └──< Notification        └──< Quiz ──< Question ──< Answer
                                  │
                           Certificate             └──< QuizAttempt
```

### Danh sách Entities

| Entity           | Mô tả                            | Trạng thái |
| ---------------- | --------------------------------- | ---------- |
| `User`           | Người dùng + role                 | ✅ Done     |
| `Course`         | Khóa học                          | ✅ Done     |
| `Category`       | Danh mục khóa học                 | ✅ Done     |
| `Section`        | Chương trong khóa học             | ✅ Done     |
| `Lesson`         | Bài học (video/text/quiz)         | ✅ Done     |
| `Enrollment`     | Đăng ký khóa học (user ↔ course) | ✅ Done     |
| `LessonProgress` | Tiến độ từng bài học              | ✅ Done     |
| `Quiz`           | Bài kiểm tra                      | ❌ Missing  |
| `Question`       | Câu hỏi trong quiz                | ❌ Missing  |
| `Answer`         | Đáp án cho câu hỏi                | ❌ Missing  |
| `QuizAttempt`    | Lịch sử làm bài                   | ❌ Missing  |
| `Review`         | Đánh giá khóa học                 | ✅ Done     |
| `Certificate`    | Chứng chỉ hoàn thành             | ✅ Done     |
| `Notification`   | Thông báo                         | ✅ Done     |

---

## Tổng hợp tiến độ

| Phase | Nội dung                       | Tiến độ | Ưu tiên còn lại |
| ----- | ------------------------------ | ------- | ---------------- |
| **1** | Auth + User + Role             | ~85%    | Trung bình       |
| **2** | Course + Category CRUD         | ~85%    | Trung bình       |
| **3** | Section + Lesson + Upload      | ~60%    | Cao              |
| **4** | Enrollment + Progress tracking | ~85%    | Thấp             |
| **5** | Quiz + Chấm điểm              | ~0%     | **Cao**          |
| **6** | Search + Filter + Review       | ~90%    | Thấp             |
| **7** | Dashboard thống kê             | ~75%    | Trung bình       |
| **8** | Notification + Certificate     | ~80%    | Trung bình       |

---

## Việc cần làm tiếp (ưu tiên)

### 🔴 Ưu tiên cao

1. **Phase 5 — Quiz system** (toàn bộ): Entity, API CRUD, UI làm bài, chấm điểm tự động
2. **Phase 3 — CRUD đầy đủ Section/Lesson**: Update, Delete, Reorder API
3. **Phase 2 — Update/Delete course API + UI**

### 🟡 Ưu tiên trung bình

4. **Phase 1 — Change password & Forgot password API** (+ email service)
5. **Phase 7 — Student dashboard**
6. **Phase 8 — PDF certificate generation**
7. **Phase 1 — Google OAuth**
8. **Phase 3 — File upload service** (video/PDF)

### 🟢 Ưu tiên thấp

9. Phase 4 — Enrollment status management (pause/drop)
10. Phase 6 — Search theo instructor name
11. Phase 8 — Notification trigger khi có bài học mới
12. Phase 2 — Archive workflow UI
13. Phase 1 — Avatar upload API

---

## Điểm mạnh sẵn có

- **Clean Architecture** — thể hiện kiến thức thiết kế phần mềm
- **Monorepo + shared packages** — tổ chức dự án chuyên nghiệp
- **i18n (Việt/Anh)** — đa ngôn ngữ
- **Dark/Light theme** — UI hiện đại
- **Docker (PostgreSQL + Redis)** — triển khai chuyên nghiệp
- **TypeORM + Redis caching** — persistence + performance
- **Swagger API docs** — tài liệu API tự động
- **WebSocket realtime** — notifications live
- **Symbol-based DI** — clean dependency injection
- **Role-based access control** — guards + decorators
