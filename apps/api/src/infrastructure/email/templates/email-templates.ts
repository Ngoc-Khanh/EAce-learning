import { baseEmailLayout } from './base.layout'

// ─── Forgot Password ────────────────────────────────────────────────────────

export interface ForgotPasswordData {
  firstName: string
  lastName: string
  resetUrl: string
}

export function forgotPasswordTemplate(data: ForgotPasswordData): string {
  return baseEmailLayout({
    preheader: 'Đặt lại mật khẩu tài khoản EAce Learning của bạn',
    body: `
      <p class="greeting">Xin chào ${data.firstName},</p>
      <p class="subtitle">Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.</p>

      <p class="text-body">
        Nhấn vào nút bên dưới để tạo mật khẩu mới. Link này sẽ hết hạn sau <strong>15 phút</strong> vì lý do bảo mật.
      </p>

      <div class="btn-wrapper">
        <a href="${data.resetUrl}" class="btn-primary" target="_blank">
          &#128274;&nbsp; Đặt lại mật khẩu
        </a>
      </div>

      <div class="info-box">
        <p>&#9888;&#65039; Nếu bạn không yêu cầu đặt lại mật khẩu, hãy bỏ qua email này. Tài khoản của bạn vẫn an toàn.</p>
      </div>

      <div class="divider"></div>

      <p class="text-muted">
        Không nhấn được nút? Sao chép đường link sau vào trình duyệt:<br />
        <a href="${data.resetUrl}" style="color:#5b5bd6;word-break:break-all;font-size:12px;">${data.resetUrl}</a>
      </p>
    `,
  })
}

// ─── Welcome / Registration ─────────────────────────────────────────────────

export interface WelcomeData {
  firstName: string
  loginUrl: string
}

export function welcomeTemplate(data: WelcomeData): string {
  return baseEmailLayout({
    preheader: `Chào mừng ${data.firstName} đến với EAce Learning!`,
    body: `
      <p class="greeting">Chào mừng, ${data.firstName}! &#127881;</p>
      <p class="subtitle">Tài khoản của bạn đã được tạo thành công.</p>

      <p class="text-body">
        EAce Learning là nền tảng học trực tuyến với hàng trăm khóa học chất lượng cao.
        Hãy bắt đầu hành trình học tập của bạn ngay hôm nay!
      </p>

      <div class="highlight-card">
        <div class="highlight-value">&#9989;</div>
        <div class="highlight-label">Tài khoản đã kích hoạt</div>
      </div>

      <p class="text-body">Dưới đây là một vài gợi ý để bắt đầu:</p>

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
        <tr>
          <td style="padding:10px 0;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="width:36px;height:36px;background:#f0f0fa;border-radius:10px;text-align:center;vertical-align:middle;font-size:18px;">&#128218;</td>
                <td style="padding-left:14px;">
                  <div style="font-size:14px;font-weight:600;color:#1c1c1e;">Khám phá khóa học</div>
                  <div style="font-size:13px;color:#6b6b76;">Tìm khóa học phù hợp với bạn</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="width:36px;height:36px;background:#f0f0fa;border-radius:10px;text-align:center;vertical-align:middle;font-size:18px;">&#128100;</td>
                <td style="padding-left:14px;">
                  <div style="font-size:14px;font-weight:600;color:#1c1c1e;">Hoàn thiện hồ sơ</div>
                  <div style="font-size:13px;color:#6b6b76;">Thêm ảnh đại diện và thông tin cá nhân</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="width:36px;height:36px;background:#f0f0fa;border-radius:10px;text-align:center;vertical-align:middle;font-size:18px;">&#127942;</td>
                <td style="padding-left:14px;">
                  <div style="font-size:14px;font-weight:600;color:#1c1c1e;">Nhận chứng chỉ</div>
                  <div style="font-size:13px;color:#6b6b76;">Hoàn thành khóa học để nhận chứng chỉ</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <div class="btn-wrapper">
        <a href="${data.loginUrl}" class="btn-primary" target="_blank">
          &#128640;&nbsp; Bắt đầu học ngay
        </a>
      </div>
    `,
  })
}

// ─── Course Completed ───────────────────────────────────────────────────────

export interface CourseCompletedData {
  firstName: string
  courseName: string
  completionDate: string
  certificateCode: string
  certificateUrl: string
  courseUrl: string
}

export function courseCompletedTemplate(data: CourseCompletedData): string {
  return baseEmailLayout({
    preheader: `Chúc mừng! Bạn đã hoàn thành khóa học "${data.courseName}"`,
    body: `
      <div style="text-align:center;margin-bottom:24px;">
        <div style="font-size:56px;line-height:1;">&#127941;</div>
      </div>

      <p class="greeting" style="text-align:center;">Xuất sắc, ${data.firstName}!</p>
      <p class="subtitle" style="text-align:center;">Bạn đã hoàn thành khóa học thành công.</p>

      <div class="highlight-card">
        <div style="font-size:13px;color:#6b6b76;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px;font-weight:600;">Khóa học</div>
        <div style="font-size:18px;font-weight:700;color:#1c1c1e;margin-bottom:16px;">${data.courseName}</div>
        <div style="display:inline-block;background:#e8f5e9;color:#2e7d32;font-size:13px;font-weight:600;padding:6px 16px;border-radius:20px;">
          &#10003; Hoàn thành — ${data.completionDate}
        </div>
      </div>

      <p class="text-body">
        Chứng chỉ của bạn đã được cấp tự động. Bạn có thể xem, tải về, hoặc chia sẻ chứng chỉ bất cứ lúc nào.
      </p>

      <div class="info-box">
        <p><strong>Mã chứng chỉ:</strong> <code style="background:#e5e5ea;padding:2px 8px;border-radius:4px;font-size:13px;font-family:monospace;color:#5b5bd6;">${data.certificateCode}</code></p>
      </div>

      <div class="btn-wrapper">
        <a href="${data.certificateUrl}" class="btn-primary" target="_blank">
          &#128196;&nbsp; Xem chứng chỉ
        </a>
      </div>

      <div class="divider"></div>

      <p class="text-muted" style="text-align:center;">
        Tiếp tục hành trình học tập? <a href="${data.courseUrl}" style="color:#5b5bd6;">Khám phá thêm khóa học</a>
      </p>
    `,
  })
}

// ─── New Course Notification ────────────────────────────────────────────────

export interface NewCourseData {
  firstName: string
  courseName: string
  instructorName: string
  courseDescription: string
  courseUrl: string
  courseLevel: string
}

export function newCourseTemplate(data: NewCourseData): string {
  return baseEmailLayout({
    preheader: `Khóa học mới: "${data.courseName}" đã có trên EAce Learning`,
    body: `
      <p class="greeting">Xin chào ${data.firstName},</p>
      <p class="subtitle">Có một khóa học mới vừa được đăng tải mà bạn có thể sẽ quan tâm!</p>

      <div style="background:#ffffff;border:1px solid #e8e8f0;border-radius:12px;overflow:hidden;margin:24px 0;">
        <div style="background:linear-gradient(135deg, #5b5bd6 0%, #7c7ce0 100%);padding:24px;text-align:center;">
          <div style="font-size:13px;color:rgba(255,255,255,0.8);margin-bottom:6px;text-transform:uppercase;letter-spacing:1px;">Khóa học mới</div>
          <div style="font-size:20px;font-weight:700;color:#ffffff;">${data.courseName}</div>
        </div>
        <div style="padding:20px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding:8px 0;">
                <span style="font-size:13px;color:#6b6b76;">Giảng viên:</span>
                <span style="font-size:14px;font-weight:600;color:#1c1c1e;float:right;">${data.instructorName}</span>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 0;border-top:1px solid #f0f0f2;">
                <span style="font-size:13px;color:#6b6b76;">Cấp độ:</span>
                <span style="font-size:14px;font-weight:600;color:#1c1c1e;float:right;">${data.courseLevel}</span>
              </td>
            </tr>
          </table>
          <div style="margin-top:12px;font-size:14px;color:#3a3a42;line-height:1.55;">${data.courseDescription}</div>
        </div>
      </div>

      <div class="btn-wrapper">
        <a href="${data.courseUrl}" class="btn-primary" target="_blank">
          &#128214;&nbsp; Xem khóa học
        </a>
      </div>
    `,
  })
}

// ─── Enrollment Confirmation ────────────────────────────────────────────────

export interface EnrollmentConfirmData {
  firstName: string
  courseName: string
  instructorName: string
  totalLessons: number
  courseUrl: string
}

export function enrollmentConfirmTemplate(data: EnrollmentConfirmData): string {
  return baseEmailLayout({
    preheader: `Bạn đã đăng ký thành công khóa học "${data.courseName}"`,
    body: `
      <p class="greeting">Tuyệt vời, ${data.firstName}! &#128079;</p>
      <p class="subtitle">Bạn đã đăng ký khóa học thành công.</p>

      <div class="highlight-card">
        <div style="font-size:18px;font-weight:700;color:#1c1c1e;margin-bottom:16px;">${data.courseName}</div>
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:280px;margin:0 auto;">
          <tr>
            <td style="text-align:center;padding:8px;">
              <div style="font-size:24px;font-weight:700;color:#5b5bd6;">${data.totalLessons}</div>
              <div style="font-size:12px;color:#6b6b76;">Bài học</div>
            </td>
            <td style="width:1px;background:#e5e5ea;"></td>
            <td style="text-align:center;padding:8px;">
              <div style="font-size:24px;font-weight:700;color:#5b5bd6;">0%</div>
              <div style="font-size:12px;color:#6b6b76;">Tiến độ</div>
            </td>
          </tr>
        </table>
      </div>

      <div class="info-box">
        <p>&#128188; <strong>Giảng viên:</strong> ${data.instructorName}</p>
      </div>

      <p class="text-body">
        Hãy bắt đầu ngay bài học đầu tiên để xây dựng nền tảng vững chắc. Bạn có thể học bất cứ lúc nào, ở bất cứ đâu!
      </p>

      <div class="btn-wrapper">
        <a href="${data.courseUrl}" class="btn-primary" target="_blank">
          &#9654;&#65039;&nbsp; Bắt đầu học
        </a>
      </div>
    `,
  })
}
