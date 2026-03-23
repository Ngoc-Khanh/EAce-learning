import { baseEmailLayout, EMAIL_COLORS as C } from './base.layout'

/**
 * Shared inline-style fragments mapped to the web design system.
 *
 * Button    → bg-primary, rounded-lg (10px), font-medium, text-sm, h-9
 * Card      → bg-card, rounded-xl (14px), ring-1 ring-foreground/10
 * Badge     → rounded-full, text-xs, font-medium
 * Info box  → bg-secondary (--secondary), border-l-3 --primary
 * Muted     → text-muted-foreground (--muted-foreground)
 * Body      → --foreground, 15px, line-height 1.6
 */

/* ── Reusable style helpers ── */

const btn = [
  `display:inline-block`,
  `padding:12px 32px`,
  `background-color:${C.primary}`,
  `color:${C.primaryFg}`,
  `font-size:14px`,
  `font-weight:500`,
  `text-decoration:none`,
  `border-radius:10px`,
  `letter-spacing:-0.01em`,
].join(';')

const heading = [
  `font-size:22px`,
  `font-weight:600`,
  `color:${C.fg}`,
  `letter-spacing:-0.025em`,
  `margin:0 0 6px`,
].join(';')

const sub = [
  `font-size:14px`,
  `color:${C.mutedFg}`,
  `line-height:1.5`,
  `margin:0 0 24px`,
].join(';')

const body = [
  `font-size:14px`,
  `color:${C.fg}`,
  `line-height:1.65`,
  `margin:0 0 20px`,
].join(';')

const muted = [
  `font-size:13px`,
  `color:${C.tertiary}`,
  `line-height:1.5`,
  `margin:0`,
].join(';')

const infoBox = [
  `background:${C.secondary}`,
  `border-left:3px solid ${C.primary}`,
  `border-radius:10px`,
  `padding:14px 18px`,
  `margin:20px 0`,
].join(';')

const infoText = [
  `font-size:13px`,
  `color:${C.fg}`,
  `line-height:1.55`,
  `margin:0`,
].join(';')

const divider = [
  `height:1px`,
  `background:${C.accent}`,
  `border:none`,
  `margin:24px 0`,
].join(';')

const highlightCard = [
  `background:${C.secondary}`,
  `border:1px solid ${C.border}`,
  `border-radius:14px`,
  `padding:24px`,
  `margin:24px 0`,
  `text-align:center`,
].join(';')

const badge = (bg: string, fg: string) =>
  `display:inline-block;padding:4px 14px;border-radius:9999px;font-size:12px;font-weight:500;background:${bg};color:${fg};`

const stepIcon = [
  `width:36px`,
  `height:36px`,
  `background:${C.secondary}`,
  `border-radius:10px`,
  `text-align:center`,
  `vertical-align:middle`,
  `font-size:17px`,
  `line-height:36px`,
].join(';')

const stepTitle = `font-size:14px;font-weight:600;color:${C.fg};margin:0;`
const stepDesc = `font-size:13px;color:${C.mutedFg};margin:2px 0 0;`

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
      <p style="${heading}">Xin ch&agrave;o ${data.firstName},</p>
      <p style="${sub}">Ch&uacute;ng t&ocirc;i nhận được y&ecirc;u cầu đặt lại mật khẩu cho t&agrave;i khoản của bạn.</p>

      <p style="${body}">
        Nhấn v&agrave;o n&uacute;t b&ecirc;n dưới để tạo mật khẩu mới. Link n&agrave;y sẽ hết hạn sau <strong>15 ph&uacute;t</strong> v&igrave; l&yacute; do bảo mật.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 0 28px;">
        <a href="${data.resetUrl}" class="cta-btn" style="${btn}" target="_blank">Đặt lại mật khẩu</a>
      </td></tr></table>

      <div style="${infoBox}">
        <p style="${infoText}">Nếu bạn kh&ocirc;ng y&ecirc;u cầu đặt lại mật khẩu, h&atilde;y bỏ qua email n&agrave;y. T&agrave;i khoản của bạn vẫn an to&agrave;n.</p>
      </div>

      <hr style="${divider}" />

      <p style="${muted}">
        Kh&ocirc;ng nhấn được n&uacute;t? Sao ch&eacute;p đường link sau v&agrave;o tr&igrave;nh duyệt:<br />
        <a href="${data.resetUrl}" style="color:${C.primary};word-break:break-all;font-size:12px;">${data.resetUrl}</a>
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
      <p style="${heading}">Ch&agrave;o mừng, ${data.firstName}!</p>
      <p style="${sub}">T&agrave;i khoản của bạn đ&atilde; được tạo th&agrave;nh c&ocirc;ng.</p>

      <p style="${body}">
        EAce Learning l&agrave; nền tảng học trực tuyến với h&agrave;ng trăm kh&oacute;a học chất lượng cao.
        H&atilde;y bắt đầu h&agrave;nh tr&igrave;nh học tập của bạn ngay h&ocirc;m nay.
      </p>

      <div style="${highlightCard}">
        <div style="font-size:28px;line-height:1;margin-bottom:6px;">&#9989;</div>
        <div style="font-size:13px;color:${C.mutedFg};font-weight:500;">T&agrave;i khoản đ&atilde; k&iacute;ch hoạt</div>
      </div>

      <p style="${body}">Dưới đ&acirc;y l&agrave; gợi &yacute; để bắt đầu:</p>

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
        ${_stepRow('&#128218;', 'Khám phá khóa học', 'Tìm khóa học phù hợp với mục tiêu của bạn')}
        ${_stepRow('&#128100;', 'Hoàn thiện hồ sơ', 'Thêm ảnh đại diện và thông tin cá nhân')}
        ${_stepRow('&#127942;', 'Nhận chứng chỉ', 'Hoàn thành khóa học để được cấp chứng chỉ')}
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:4px 0 8px;">
        <a href="${data.loginUrl}" class="cta-btn" style="${btn}" target="_blank">Bắt đầu học ngay</a>
      </td></tr></table>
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
      <div style="text-align:center;margin-bottom:20px;">
        <div style="font-size:48px;line-height:1;">&#127941;</div>
      </div>

      <p style="${heading}text-align:center;">Xuất sắc, ${data.firstName}!</p>
      <p style="${sub}text-align:center;">Bạn đ&atilde; ho&agrave;n th&agrave;nh kh&oacute;a học th&agrave;nh c&ocirc;ng.</p>

      <div style="${highlightCard}">
        <div style="font-size:12px;color:${C.mutedFg};text-transform:uppercase;letter-spacing:0.08em;font-weight:500;margin-bottom:8px;">Kh&oacute;a học</div>
        <div style="font-size:17px;font-weight:600;color:${C.fg};margin-bottom:14px;letter-spacing:-0.01em;">${data.courseName}</div>
        <div style="${badge('#e8f5e9', '#16a34a')}">
          &#10003;&ensp;Ho&agrave;n th&agrave;nh &mdash; ${data.completionDate}
        </div>
      </div>

      <p style="${body}">
        Chứng chỉ của bạn đ&atilde; được cấp tự động. Bạn c&oacute; thể xem, tải về, hoặc chia sẻ chứng chỉ bất cứ l&uacute;c n&agrave;o.
      </p>

      <div style="${infoBox}">
        <p style="${infoText}">
          <strong>M&atilde; chứng chỉ:</strong>&ensp;
          <code style="background:${C.accent};padding:3px 10px;border-radius:6px;font-size:13px;font-family:'Geist Mono',ui-monospace,monospace;color:${C.primary};letter-spacing:0.02em;">${data.certificateCode}</code>
        </p>
      </div>

      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 0 28px;">
        <a href="${data.certificateUrl}" class="cta-btn" style="${btn}" target="_blank">Xem chứng chỉ</a>
      </td></tr></table>

      <hr style="${divider}" />

      <p style="${muted}text-align:center;">
        Tiếp tục h&agrave;nh tr&igrave;nh học tập?&ensp;<a href="${data.courseUrl}" style="color:${C.primary};text-decoration:none;font-weight:500;">Kh&aacute;m ph&aacute; th&ecirc;m kh&oacute;a học</a>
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
      <p style="${heading}">Xin ch&agrave;o ${data.firstName},</p>
      <p style="${sub}">C&oacute; kh&oacute;a học mới vừa được đăng tải m&agrave; bạn c&oacute; thể quan t&acirc;m.</p>

      <!-- Course card — rounded-xl (14px), ring-1 -->
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:20px 0;border-radius:14px;border:1px solid ${C.border};overflow:hidden;">
        <!-- Header band — bg-primary -->
        <tr>
          <td style="background:${C.primary};padding:20px 24px;text-align:center;">
            <div style="font-size:11px;color:rgba(255,255,255,0.75);text-transform:uppercase;letter-spacing:0.1em;font-weight:500;margin-bottom:6px;">Kh&oacute;a học mới</div>
            <div style="font-size:18px;font-weight:600;color:${C.primaryFg};letter-spacing:-0.01em;">${data.courseName}</div>
          </td>
        </tr>
        <!-- Details — bg-card -->
        <tr>
          <td style="background:${C.card};padding:18px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="padding:6px 0;font-size:13px;color:${C.mutedFg};">Giảng vi&ecirc;n</td>
                <td style="padding:6px 0;font-size:14px;font-weight:500;color:${C.fg};text-align:right;">${data.instructorName}</td>
              </tr>
              <tr>
                <td colspan="2" style="height:1px;background:${C.accent};font-size:0;"></td>
              </tr>
              <tr>
                <td style="padding:6px 0;font-size:13px;color:${C.mutedFg};">Cấp độ</td>
                <td style="padding:6px 0;text-align:right;">
                  <span style="${badge(C.secondary, C.primary)}">${data.courseLevel}</span>
                </td>
              </tr>
            </table>
            <p style="font-size:13px;color:${C.mutedFg};line-height:1.55;margin:12px 0 0;">${data.courseDescription}</p>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:8px 0 4px;">
        <a href="${data.courseUrl}" class="cta-btn" style="${btn}" target="_blank">Xem kh&oacute;a học</a>
      </td></tr></table>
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
      <p style="${heading}">Tuyệt vời, ${data.firstName}!</p>
      <p style="${sub}">Bạn đ&atilde; đăng k&yacute; kh&oacute;a học th&agrave;nh c&ocirc;ng.</p>

      <div style="${highlightCard}">
        <div style="font-size:17px;font-weight:600;color:${C.fg};margin-bottom:18px;letter-spacing:-0.01em;">${data.courseName}</div>
        <table cellpadding="0" cellspacing="0" border="0" align="center">
          <tr>
            <td style="text-align:center;padding:0 20px;">
              <div style="font-size:24px;font-weight:600;color:${C.primary};">${data.totalLessons}</div>
              <div style="font-size:12px;color:${C.mutedFg};margin-top:2px;">B&agrave;i học</div>
            </td>
            <td style="width:1px;height:32px;background:${C.border};font-size:0;"></td>
            <td style="text-align:center;padding:0 20px;">
              <div style="font-size:24px;font-weight:600;color:${C.primary};">0%</div>
              <div style="font-size:12px;color:${C.mutedFg};margin-top:2px;">Tiến độ</div>
            </td>
          </tr>
        </table>
      </div>

      <div style="${infoBox}">
        <p style="${infoText}"><strong>Giảng vi&ecirc;n:</strong>&ensp;${data.instructorName}</p>
      </div>

      <p style="${body}">
        H&atilde;y bắt đầu ngay b&agrave;i học đầu ti&ecirc;n để x&acirc;y dựng nền tảng vững chắc. Bạn c&oacute; thể học bất cứ l&uacute;c n&agrave;o, ở bất cứ đ&acirc;u.
      </p>

      <table width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:8px 0 4px;">
        <a href="${data.courseUrl}" class="cta-btn" style="${btn}" target="_blank">Bắt đầu học</a>
      </td></tr></table>
    `,
  })
}

// ─── Private helpers ────────────────────────────────────────────────────────

function _stepRow(icon: string, title: string, desc: string): string {
  return `
    <tr>
      <td style="padding:8px 0;">
        <table cellpadding="0" cellspacing="0" border="0" width="100%">
          <tr>
            <td class="step-icon" style="${stepIcon}">${icon}</td>
            <td style="padding-left:14px;">
              <p style="${stepTitle}">${title}</p>
              <p style="${stepDesc}">${desc}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>`
}
