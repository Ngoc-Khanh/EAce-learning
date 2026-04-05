/**
 * Base email layout for EAce Learning
 *
 * Design tokens synced from packages/ui/src/styles/globals.css (light mode):
 *   --background:       #f5f5f7
 *   --foreground:        #1c1c1e
 *   --card:              #ffffff
 *   --primary:           #5b5bd6
 *   --primary-foreground:#ffffff
 *   --secondary:         #f0f0f2
 *   --muted-foreground:  #6b6b76
 *   --accent:            #ededf0
 *   --border:            #e5e5ea
 *   --text-tertiary:     #8e8e93
 *   --radius (base):     10px
 *   --radius-xl:         14px
 *   --radius-2xl:        18px
 *   Font:                Geist / system-ui fallback
 */

export interface EmailLayoutOptions {
  preheader?: string
  body: string
}

/* ── Color constants (single source of truth) ── */
const C = {
  bg: '#f5f5f7',
  fg: '#1c1c1e',
  card: '#ffffff',
  primary: '#5b5bd6',
  primaryFg: '#ffffff',
  secondary: '#f0f0f2',
  muted: '#f0f0f2',
  mutedFg: '#6b6b76',
  accent: '#ededf0',
  border: '#e5e5ea',
  tertiary: '#8e8e93',
  quaternary: '#aeaeb2',
} as const

export { C as EMAIL_COLORS }

export function baseEmailLayout({
  preheader,
  body,
}: EmailLayoutOptions): string {
  const year = new Date().getFullYear()

  return /* html */ `
<!DOCTYPE html>
<html lang="vi" xmlns="http://www.w3.org/1999/xhtml">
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
    /* Geist is the Next.js default; fall back to system stack for email clients */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }

    body {
      margin: 0 !important;
      padding: 0 !important;
      background-color: ${C.bg};
      font-family: 'Geist', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: ${C.fg};
      -webkit-font-smoothing: antialiased;
    }

    @media only screen and (max-width: 600px) {
      .outer-pad { padding: 16px 10px !important; }
      .card-inner { padding: 24px 20px 28px !important; }
      .heading { font-size: 20px !important; }
      .cta-btn { padding: 11px 24px !important; font-size: 13px !important; }
      .step-icon { width: 32px !important; height: 32px !important; font-size: 15px !important; }
    }
  </style>
</head>
<body>
  ${preheader ? `<div style="display:none;font-size:1px;color:${C.bg};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${preheader}</div>` : ''}

  <!-- Wrapper — matches --background -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${C.bg};">
    <tr>
      <td align="center" class="outer-pad" style="padding:40px 16px;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;">

          <!-- ─── Logo ─── -->
          <tr>
            <td align="center" style="padding-bottom:24px;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width:36px;height:36px;background:${C.primary};border-radius:10px;text-align:center;vertical-align:middle;font-size:20px;line-height:36px;">&#127891;</td>
                  <td style="padding-left:10px;font-size:18px;font-weight:600;color:${C.fg};letter-spacing:-0.025em;">EAce Learning</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ─── Card — matches --card, rounded-2xl (18px), ring-1 ring-foreground/10 ─── -->
          <tr>
            <td style="background:${C.card};border-radius:18px;border:1px solid rgba(28,28,30,0.08);overflow:hidden;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <!-- Accent strip (3px) -->
                <tr><td style="height:3px;background:${C.primary};font-size:0;line-height:0;">&nbsp;</td></tr>
                <!-- Body -->
                <tr>
                  <td class="card-inner" style="padding:32px 32px 36px;">
                    ${body}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ─── Footer — matches web footer: border-t bg-muted text-muted-foreground ─── -->
          <tr>
            <td style="padding:24px 16px 8px;text-align:center;">
              <p style="font-size:12px;color:${C.tertiary};line-height:1.7;margin:0;">
                &copy; ${year} EAce Learning &middot; All rights reserved.
              </p>
              <p style="font-size:12px;color:${C.quaternary};line-height:1.7;margin:4px 0 0;">
                Email n&agrave;y được gửi tự động, vui l&ograve;ng kh&ocirc;ng trả lời trực tiếp.
              </p>
              <table cellpadding="0" cellspacing="0" border="0" align="center" style="margin-top:12px;">
                <tr>
                  <td style="padding:0 8px;"><a href="#" style="font-size:12px;color:${C.mutedFg};text-decoration:none;">Trợ gi&uacute;p</a></td>
                  <td style="width:1px;height:12px;background:${C.border};font-size:0;"></td>
                  <td style="padding:0 8px;"><a href="#" style="font-size:12px;color:${C.mutedFg};text-decoration:none;">Điều khoản</a></td>
                  <td style="width:1px;height:12px;background:${C.border};font-size:0;"></td>
                  <td style="padding:0 8px;"><a href="#" style="font-size:12px;color:${C.mutedFg};text-decoration:none;">Bảo mật</a></td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
