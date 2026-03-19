# EAce Learning — Kế hoạch phát triển đồ án

## Tổng quan

Website học trực tuyến (E-Learning) với đầy đủ tính năng quản lý khóa học, bài học, kiểm tra và theo dõi tiến độ học tập.

---

## Phase 1: Xác thực & Quản lý người dùng

- [ ] Entity `User` (name, email, password, avatar, role, status)
- [ ] Đăng ký / Đăng nhập (email + password)
- [ ] OAuth Google (next-auth)
- [ ] Phân quyền: **Student**, **Instructor**, **Admin**
- [ ] Quản lý hồ sơ cá nhân, đổi avatar
- [ ] Quên mật khẩu / Đổi mật khẩu
- [ ] Guard & Decorator phân quyền trên API

## Phase 2: Khóa học & Danh mục

- [ ] Entity `Category` (name, slug, description, icon)
- [ ] Entity `Course` (title, description, thumbnail, price, status, level, instructorId)
- [ ] CRUD khóa học cho Instructor
- [ ] CRUD danh mục cho Admin
- [ ] Trạng thái khóa học: Draft → Published → Archived
- [ ] Trang danh sách khóa học (web)
- [ ] Trang chi tiết khóa học (web)

## Phase 3: Nội dung bài học

- [ ] Entity `Section` (title, order, courseId)
- [ ] Entity `Lesson` (title, type, content, videoUrl, duration, order, sectionId)
- [ ] CRUD Section & Lesson cho Instructor
- [ ] Upload video / tài liệu đính kèm (PDF)
- [ ] Trình phát video bài học
- [ ] Hiển thị nội dung văn bản (rich text)

## Phase 4: Đăng ký & Tiến độ học tập

- [ ] Entity `Enrollment` (userId, courseId, enrolledAt, status)
- [ ] Entity `LessonProgress` (userId, lessonId, completed, completedAt)
- [ ] API đăng ký (enroll) khóa học
- [ ] Đánh dấu bài học đã hoàn thành
- [ ] Thanh tiến độ (progress bar) cho mỗi khóa học
- [ ] Trang "Khóa học của tôi"

## Phase 5: Kiểm tra & Đánh giá

- [ ] Entity `Quiz` (title, courseId/sectionId, passingScore, timeLimit)
- [ ] Entity `Question` (content, type, quizId)
- [ ] Entity `Answer` (content, isCorrect, questionId)
- [ ] Entity `QuizAttempt` (userId, quizId, score, submittedAt)
- [ ] CRUD quiz cho Instructor
- [ ] Giao diện làm bài trắc nghiệm
- [ ] Chấm điểm tự động & hiển thị kết quả

## Phase 6: Tìm kiếm, Lọc & Đánh giá khóa học

- [ ] Entity `Review` (userId, courseId, rating, comment)
- [ ] Tìm kiếm khóa học theo tên, danh mục, instructor
- [ ] Bộ lọc: miễn phí/trả phí, rating, level, danh mục
- [ ] Đánh giá sao (1-5) và viết nhận xét
- [ ] Hiển thị rating trung bình trên card khóa học

## Phase 7: Dashboard thống kê

- [ ] **Admin**: Tổng user, tổng khóa học, doanh thu, biểu đồ tăng trưởng
- [ ] **Instructor**: Số học viên, tiến độ trung bình, doanh thu
- [ ] **Student**: Khóa học đang học, tiến độ, điểm quiz
- [ ] Biểu đồ trực quan (chart library)

## Phase 8: Thông báo & Chứng chỉ

- [ ] Entity `Notification` (userId, title, message, read, type)
- [ ] Entity `Certificate` (userId, courseId, code, issuedAt)
- [ ] Realtime notification qua WebSocket
- [ ] Thông báo khi có bài học mới, kết quả quiz
- [ ] Tự động tạo certificate (PDF) khi hoàn thành khóa học
- [ ] Mã xác thực certificate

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

| Entity           | Mô tả                              |
| ---------------- | ----------------------------------- |
| `User`           | Người dùng + role                   |
| `Course`         | Khóa học                            |
| `Category`       | Danh mục khóa học                   |
| `Section`        | Chương trong khóa học               |
| `Lesson`         | Bài học (video/text/file)           |
| `Enrollment`     | Đăng ký khóa học (user ↔ course)   |
| `LessonProgress` | Tiến độ từng bài học                |
| `Quiz`           | Bài kiểm tra                        |
| `Question`       | Câu hỏi trong quiz                  |
| `Answer`         | Đáp án cho câu hỏi                  |
| `QuizAttempt`    | Lịch sử làm bài                    |
| `Review`         | Đánh giá khóa học                   |
| `Certificate`    | Chứng chỉ hoàn thành               |
| `Notification`   | Thông báo                           |

---

## Mức độ ưu tiên

| Phase     | Nội dung                       | Ưu tiên      |
| --------- | ------------------------------ | ------------- |
| **1**     | Auth + User + Role             | Cao           |
| **2**     | Course + Category CRUD         | Cao           |
| **3**     | Section + Lesson + Upload      | Cao           |
| **4**     | Enrollment + Progress tracking | Cao           |
| **5**     | Quiz + Chấm điểm              | Trung bình    |
| **6**     | Search + Filter + Review       | Trung bình    |
| **7**     | Dashboard thống kê             | Trung bình    |
| **8**     | Notification + Certificate     | Thấp          |

---

## Điểm mạnh sẵn có

- **Clean Architecture** — thể hiện kiến thức thiết kế phần mềm
- **Monorepo + shared packages** — tổ chức dự án chuyên nghiệp
- **i18n (Việt/Anh)** — đa ngôn ngữ
- **Dark/Light theme** — UI hiện đại
- **Docker (PostgreSQL + Redis)** — triển khai chuyên nghiệp
- **TypeORM + Redis caching** — persistence + performance
- **Swagger API docs** — tài liệu API tự động
