/**
 * Base email layout for EAce Learning
 * Brand colors: Primary #5b5bd6, Background #f5f5f7, Card #ffffff
 */

export interface EmailLayoutOptions {
  preheader?: string
  body: string
}

export function baseEmailLayout({ preheader, body }: EmailLayoutOptions): string {
  return `
<!DOCTYPE html>
<html lang="vi" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>EAce Learning</title>
  <!--[if mso]>
  <noscript><xml>
    <o:OfficeDocumentSettings>
      <o:AllowPNG/>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml></noscript>
  <![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body, table, td, a {
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }

    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }

    body {
      margin: 0 !important;
      padding: 0 !important;
      background-color: #f0f0f3;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1c1c1e;
    }

    .email-wrapper {
      width: 100%;
      background-color: #f0f0f3;
      padding: 40px 16px;
    }

    .email-container {
      max-width: 560px;
      margin: 0 auto;
    }

    /* Header */
    .email-header {
      text-align: center;
      padding: 32px 0 24px;
    }

    .logo-icon {
      display: inline-block;
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #5b5bd6 0%, #7c7ce0 100%);
      border-radius: 14px;
      margin-bottom: 12px;
      line-height: 48px;
      font-size: 24px;
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: #1c1c1e;
      letter-spacing: -0.3px;
    }

    .logo-text span {
      color: #5b5bd6;
    }

    /* Card */
    .email-card {
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 6px 16px rgba(0, 0, 0, 0.04);
      overflow: hidden;
    }

    .card-accent {
      height: 4px;
      background: linear-gradient(90deg, #5b5bd6 0%, #8b8be8 40%, #b4b4f0 70%, #5b5bd6 100%);
      background-size: 200% 100%;
    }

    .card-body {
      padding: 36px 32px 40px;
    }

    /* Typography */
    .greeting {
      font-size: 22px;
      font-weight: 700;
      color: #1c1c1e;
      margin-bottom: 8px;
      letter-spacing: -0.3px;
    }

    .subtitle {
      font-size: 15px;
      color: #6b6b76;
      margin-bottom: 28px;
      line-height: 1.5;
    }

    .text-body {
      font-size: 15px;
      color: #3a3a42;
      line-height: 1.65;
      margin-bottom: 24px;
    }

    .text-muted {
      font-size: 13px;
      color: #9b9ba0;
      line-height: 1.5;
    }

    /* Primary Button */
    .btn-wrapper {
      text-align: center;
      margin: 28px 0 32px;
    }

    .btn-primary {
      display: inline-block;
      padding: 14px 36px;
      background: linear-gradient(135deg, #5b5bd6 0%, #6e6edc 100%);
      color: #ffffff !important;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
      border-radius: 10px;
      letter-spacing: 0.2px;
      box-shadow: 0 2px 8px rgba(91, 91, 214, 0.35);
      transition: all 0.2s ease;
    }

    .btn-primary:hover {
      box-shadow: 0 4px 14px rgba(91, 91, 214, 0.45);
    }

    /* Info Box */
    .info-box {
      background: #f5f5f8;
      border-radius: 10px;
      padding: 16px 20px;
      margin: 20px 0;
      border-left: 3px solid #5b5bd6;
    }

    .info-box p {
      font-size: 13px;
      color: #4a4a54;
      line-height: 1.55;
      margin: 0;
    }

    /* Highlight Card */
    .highlight-card {
      background: linear-gradient(135deg, #f8f8ff 0%, #f0f0fa 100%);
      border: 1px solid #e8e8f0;
      border-radius: 12px;
      padding: 24px;
      margin: 24px 0;
      text-align: center;
    }

    .highlight-value {
      font-size: 28px;
      font-weight: 700;
      color: #5b5bd6;
      margin-bottom: 4px;
    }

    .highlight-label {
      font-size: 13px;
      color: #6b6b76;
    }

    /* Divider */
    .divider {
      height: 1px;
      background: #ededf0;
      margin: 24px 0;
    }

    /* Footer */
    .email-footer {
      text-align: center;
      padding: 28px 20px 16px;
    }

    .footer-text {
      font-size: 12px;
      color: #9b9ba0;
      line-height: 1.6;
    }

    .footer-text a {
      color: #5b5bd6;
      text-decoration: none;
    }

    .footer-links {
      margin-top: 12px;
    }

    .footer-links a {
      display: inline-block;
      font-size: 12px;
      color: #6b6b76;
      text-decoration: none;
      margin: 0 10px;
    }

    .social-row {
      margin: 16px 0 8px;
    }

    .social-icon {
      display: inline-block;
      width: 32px;
      height: 32px;
      background: #e5e5ea;
      border-radius: 8px;
      margin: 0 4px;
      line-height: 32px;
      font-size: 14px;
      color: #6b6b76;
      text-decoration: none;
    }

    /* Responsive */
    @media only screen and (max-width: 600px) {
      .email-wrapper { padding: 20px 12px !important; }
      .card-body { padding: 28px 20px 32px !important; }
      .greeting { font-size: 20px !important; }
      .btn-primary { padding: 12px 28px !important; }
    }
  </style>
</head>
<body>
  ${preheader ? `<div style="display:none;font-size:1px;color:#f0f0f3;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${preheader}</div>` : ''}

  <div class="email-wrapper">
    <div class="email-container">

      <!-- Logo -->
      <div class="email-header">
        <div class="logo-icon">&#127891;</div>
        <div class="logo-text">E<span>Ace</span> Learning</div>
      </div>

      <!-- Main Card -->
      <div class="email-card">
        <div class="card-accent"></div>
        <div class="card-body">
          ${body}
        </div>
      </div>

      <!-- Footer -->
      <div class="email-footer">
        <div class="footer-text">
          &copy; ${new Date().getFullYear()} EAce Learning. All rights reserved.<br />
          Email này được gửi tự động, vui lòng không trả lời trực tiếp.
        </div>
        <div class="footer-links">
          <a href="#">Trung tâm trợ giúp</a>
          <a href="#">Điều khoản</a>
          <a href="#">Chính sách bảo mật</a>
        </div>
      </div>

    </div>
  </div>
</body>
</html>`
}
