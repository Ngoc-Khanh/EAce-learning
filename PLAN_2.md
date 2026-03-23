# EAce Learning — Kế hoạch phát triển đồ án (Cập nhật 24/03/2026)

## Tổng quan

Website học trực tuyến (E-Learning) với đầy đủ tính năng quản lý khóa học, bài học, kiểm tra và theo dõi tiến độ học tập.

**Tiến độ tổng thể: ~93%**

---

## Phase 1: Xác thực & Quản lý người dùng (~95%)

- [x] Entity `User` (username, email, password, firstName, lastName, avatar, role, status)
- [x] Đăng ký / Đăng nhập (email/username + password, Argon2 hash)
- [ ] OAuth Google (next-auth) — *hiện chỉ có Credentials provider*
- [x] Phân quyền: **Student**, **Instructor**, **Admin** (enum UserRole)
- [x] Quản lý hồ sơ cá nhân (GET/PATCH `/users/me`)
- [x] Avatar upload — *dùng chung endpoint `POST /upload`, URL lưu vào profile*
- [x] Đổi mật khẩu (PATCH `/auths/change-password`) — verify current + hash new
- [x] Quên mật khẩu (POST `/auths/forgot-password`) — gửi email reset link (JWT 15 phút)
- [x] Đặt lại mật khẩu (POST `/auths/reset-password`) — verify token + hash new
- [x] Email service (Nodemailer + SMTP)
- [x] Guard & Decorator phân quyền (JwtAuthGuard, RolesGuard, @Roles, @CurrentUser, OptionalJwtAuthGuard)
- [x] Admin: Quản lý user (list, update role, update status)

---

## Phase 2: Khóa học & Danh mục (~95%)

- [x] Entity `Category` (name, slug, description, thumbnail, parentId)
- [x] Entity `Course` (title, slug, description, thumbnail, price, status, level, instructorId, categoryId)
- [x] CRUD danh mục cho Admin (Create, Read, Update, Delete)
- [x] Tạo khóa học cho Instructor (POST `/courses`)
- [x] Cập nhật khóa học (PATCH `/courses/:slug`) — title, description, thumbnail, price, level, category
- [x] Xóa khóa học (DELETE `/courses/:slug`) — cascade xóa sections, lessons, progress, enrollments, reviews
- [x] Trạng thái khóa học: Draft → Published → Archived (với validation chuyển trạng thái)
- [ ] Archive workflow UI — *API có nhưng chưa tích hợp vào manage page*
- [x] Trang danh sách khóa học (search, filter, pagination)
- [x] Trang chi tiết khóa học (SSR, sections, reviews, enrollment)
- [x] Admin: Quản lý danh mục (UI đầy đủ với dialog create/edit/delete)

---

## Phase 3: Nội dung bài học (~95%)

- [x] Entity `Section` (title, order, courseId)
- [x] Entity `Lesson` (title, type, content, videoUrl, duration, order, isFree, sectionId)
- [x] CRUD Section cho Instructor (Create, Update, Delete)
- [x] CRUD Lesson cho Instructor (Create, Update, Delete)
- [x] Sắp xếp lại thứ tự Section (PUT `/sections/reorder`)
- [x] Sắp xếp lại thứ tự Lesson (PUT `/lessons/reorder`)
- [x] Upload video / ảnh qua Cloudinary (POST `/upload`)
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

## Phase 5: Kiểm tra & Đánh giá (~85%)

- [x] Entity `Quiz` (title, sectionId, passingScore, timeLimit)
- [x] Entity `Question` (content, type: SINGLE_CHOICE/MULTIPLE_CHOICE, quizId)
- [x] Entity `Answer` (content, isCorrect, questionId)
- [x] Entity `QuizAttempt` (userId, quizId, score, passed, submittedAt)
- [x] CRUD quiz cho Instructor (POST, GET, DELETE `/quizzes`)
- [x] Submit bài làm + chấm điểm tự động (POST `/quizzes/:id/attempts`)
- [x] Lịch sử làm bài (GET `/quizzes/:id/attempts`)
- [x] Thông báo kết quả quiz (NotificationTypes.QUIZ_RESULT)
- [ ] Giao diện làm bài trắc nghiệm (Frontend QuizPlayer component) — *API đầy đủ, thiếu UI*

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

## Phase 7: Dashboard thống kê (~100%)

- [x] **Admin**: Tổng user, tổng khóa học, tổng enrollments, tổng reviews + biểu đồ (DonutChart user role, course status, top rated courses, recent enrollments)
- [x] **Instructor**: Tổng khóa học, tổng học viên, tổng reviews, rating TB + biểu đồ (EnrollmentChart 30 ngày, RatingRing distribution)
- [x] **Student**: Khóa học đang học, tiến độ, điểm quiz, recent activity (GET `/dashboard/student`)
- [x] Biểu đồ trực quan (EnrollmentChart, DonutChart, RatingRing, StatCard)

---

## Phase 8: Thông báo & Chứng chỉ (~95%)

- [x] Entity `Notification` (userId, title, message, read, type) — 6 types: SYSTEM, NEW_COURSE, COURSE_COMPLETED, CERTIFICATE_ISSUED, NEW_LESSON, QUIZ_RESULT
- [x] Entity `Certificate` (userId, courseId, code, issuedAt) — code format: `EACE-{YEAR}-{UUID8}`
- [x] Realtime notification qua WebSocket (Socket provider + hook)
- [x] Thông báo khi hoàn thành khóa học & cấp chứng chỉ
- [x] Tự động tạo certificate khi hoàn thành 100% khóa học
- [x] Mã xác thực certificate (public verify page, không cần auth)
- [x] UI: Trang notifications (paginated, mark read, type colors), notification bell
- [x] UI: Trang certificates (list, download PDF, copy code)
- [x] Tạo certificate dạng PDF (PDFKit — A4 landscape, professional design)
- [x] Thông báo kết quả quiz — *auto trigger khi submit attempt*
- [ ] Thông báo khi có bài học mới — *notification type có, chưa trigger tự động trong create-lesson*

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
| `Quiz`           | Bài kiểm tra                      | ✅ Done     |
| `Question`       | Câu hỏi trong quiz                | ✅ Done     |
| `Answer`         | Đáp án cho câu hỏi                | ✅ Done     |
| `QuizAttempt`    | Lịch sử làm bài                   | ✅ Done     |
| `Review`         | Đánh giá khóa học                 | ✅ Done     |
| `Certificate`    | Chứng chỉ hoàn thành             | ✅ Done     |
| `Notification`   | Thông báo                         | ✅ Done     |

---

## Tổng hợp tiến độ

| Phase | Nội dung                       | Tiến độ | Trạng thái       |
| ----- | ------------------------------ | ------- | ---------------- |
| **1** | Auth + User + Role             | ~95%    | Gần hoàn thành   |
| **2** | Course + Category CRUD         | ~95%    | Gần hoàn thành   |
| **3** | Section + Lesson + Upload      | ~95%    | Gần hoàn thành   |
| **4** | Enrollment + Progress tracking | ~85%    | Thiếu ít         |
| **5** | Quiz + Chấm điểm              | ~85%    | Thiếu Frontend   |
| **6** | Search + Filter + Review       | ~90%    | Thiếu ít         |
| **7** | Dashboard thống kê             | ~100%   | **Hoàn thành**   |
| **8** | Notification + Certificate     | ~95%    | Gần hoàn thành   |

---

## Việc còn lại

### Còn thiếu (Backend API)

1. Phase 4 — Enrollment status management (pause/resume/drop)
2. Phase 4 — Reset tiến độ học tập
3. Phase 6 — Tìm kiếm theo tên instructor
4. Phase 8 — Notification trigger khi tạo bài học mới

### Còn thiếu (Frontend)

5. Phase 5 — QuizPlayer component (UI làm bài trắc nghiệm)
6. Phase 2 — Archive workflow UI trên manage page
7. Phase 1 — Google OAuth provider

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
- **Cloudinary upload** — image/video cloud storage
- **Email service** — Nodemailer SMTP
- **PDF generation** — PDFKit certificate
