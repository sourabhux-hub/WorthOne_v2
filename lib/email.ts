// Transactional email — sends a branded confirmation the instant someone
// requests early access (or submits a valid invite code).
//
// Requires:
//   RESEND_API_KEY  — your Resend API key
//   EMAIL_FROM      — verified sender, e.g. "Worth One Plan <sourabh@biz4group.com>"
//                     (the biz4group.com domain must be verified in Resend for
//                     real delivery to arbitrary inboxes)
//
// If RESEND_API_KEY is unset, sending is skipped and logged — the signup is
// still captured, so local development works without email configured.

const DEFAULT_FROM = "Worth One Plan <sourabh@biz4group.com>";

type SendResult = { ok: boolean; skipped?: boolean; error?: string };

export async function sendWelcomeEmail(email: string): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || DEFAULT_FROM;

  if (!apiKey) {
    // eslint-disable-next-line no-console
    console.log(`[email] RESEND_API_KEY not set — skipping welcome email to ${email}`);
    return { ok: false, skipped: true };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: "You're on the Worth One Plan founding list",
      html: welcomeHtml(),
      text: welcomeText(),
    });
    if (error) {
      // eslint-disable-next-line no-console
      console.error(`[email] send failed: ${error.message}`);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "send failed";
    // eslint-disable-next-line no-console
    console.error(`[email] send threw: ${message}`);
    return { ok: false, error: message };
  }
}

function welcomeText(): string {
  return [
    "WORTH ONE",
    "",
    "You're on the list.",
    "",
    "Thanks for requesting early access to Worth One Plan — the AI reporting workspace built for financial advisors. We're welcoming a small founding group ahead of our September 2026 launch, and you're now in line.",
    "",
    "We'll be in touch soon with your invitation.",
    "",
    "— The Worth One Plan team, by Worth Advisors",
    "https://www.worthadvisors.com",
  ].join("\n");
}

function welcomeHtml(): string {
  // Inline styles + table layout for broad email-client compatibility.
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#141210;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#141210;">
      <tr>
        <td align="center" style="padding:40px 20px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:#1b1813;border:1px solid rgba(198,161,91,0.16);border-radius:14px;">
            <tr>
              <td style="padding:40px 40px 32px 40px;font-family:Helvetica,Arial,sans-serif;">
                <p style="margin:0 0 28px 0;font-size:12px;letter-spacing:4px;text-transform:uppercase;color:#c6a15b;">Worth One Plan</p>
                <h1 style="margin:0 0 20px 0;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:1.2;font-weight:normal;color:#ede7db;">You&rsquo;re on the list.</h1>
                <p style="margin:0 0 18px 0;font-size:15px;line-height:1.7;color:#c9c1b3;">
                  Thanks for requesting early access to Worth One Plan &mdash; the AI reporting workspace built for financial advisors. We&rsquo;re welcoming a small founding group ahead of our <strong style="color:#ede7db;">September 2026</strong> launch, and you&rsquo;re now in line.
                </p>
                <p style="margin:0 0 28px 0;font-size:15px;line-height:1.7;color:#c9c1b3;">
                  We&rsquo;ll be in touch soon with your invitation.
                </p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#a49b8c;">
                  &mdash; The Worth One Plan team<br/>
                  <span style="color:#837b6e;">by Worth Advisors</span>
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 40px 32px 40px;border-top:1px solid rgba(198,161,91,0.16);font-family:Helvetica,Arial,sans-serif;">
                <p style="margin:0;font-size:12px;line-height:1.6;color:#837b6e;">
                  You received this because you requested early access to Worth One Plan. It is a product of Worth Advisors.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
