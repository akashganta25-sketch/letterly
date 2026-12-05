import nodemailer from "nodemailer";

export interface EditorBlock {
  id: string;
  type: "h1" | "h2" | "paragraph" | "box" | "image" | "button" | "divider" | "quote";
  content: string;
  url?: string;
  caption?: string;
}

const TYPO_DOMAINS = new Set([
  "gmial.com",
  "gamil.com",
  "gmal.com",
  "gnail.com",
  "hotmial.com",
  "yaho.com",
  "outlok.com",
  "icoud.com",
]);

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "throwaway.email",
  "yopmail.com",
  "trashmail.com",
]);

export function validateEmailHygiene(email: string): { valid: boolean; reason?: string } {
  const cleaned = email.trim().toLowerCase();
  const match = /^[^\s@]+@([^\s@]+\.[^\s@]{2,})$/.exec(cleaned);
  if (!match) {
    return { valid: false, reason: "Invalid email syntax" };
  }
  const domain = match[1];
  if (TYPO_DOMAINS.has(domain)) {
    return { valid: false, reason: `Likely typo domain (${domain})` };
  }
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return { valid: false, reason: `Disposable inbox (${domain})` };
  }
  if (cleaned.startsWith("noreply@") || cleaned.startsWith("no-reply@") || cleaned.startsWith("abuse@")) {
    return { valid: false, reason: "Role/trap address excluded" };
  }
  return { valid: true };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderBlocksToHtml(blocks: EditorBlock[], newsletterName = "MailCheap"): string {
  const body = blocks
    .map((b) => {
      switch (b.type) {
        case "h1":
          return `<h1 style="font-size:26px;line-height:1.25;font-weight:700;margin:0 0 16px;color:#0a0a0a;">${escapeHtml(b.content)}</h1>`;
        case "h2":
          return `<h2 style="font-size:20px;line-height:1.3;font-weight:600;margin:24px 0 12px;color:#0a0a0a;">${escapeHtml(b.content)}</h2>`;
        case "paragraph":
          return `<p style="font-size:16px;line-height:1.65;margin:0 0 16px;color:#262626;">${escapeHtml(b.content)}</p>`;
        case "box":
          return `<div style="background:#f5f5f5;border:1px solid #e5e5e5;border-radius:10px;padding:16px 20px;margin:20px 0;font-size:15px;line-height:1.6;color:#171717;">${escapeHtml(b.content)}</div>`;
        case "quote":
          return `<blockquote style="border-left:3px solid #171717;padding-left:16px;margin:20px 0;font-style:italic;color:#404040;font-size:16px;line-height:1.6;">${escapeHtml(b.content)}</blockquote>`;
        case "image":
          return `<figure style="margin:20px 0;"><img src="${escapeHtml(b.url || "")}" alt="${escapeHtml(b.caption || "")}" style="max-width:100%;border-radius:8px;display:block;" />${b.caption ? `<figcaption style="font-size:13px;color:#737373;margin-top:8px;">${escapeHtml(b.caption)}</figcaption>` : ""}</figure>`;
        case "button":
          return `<div style="margin:24px 0;"><a href="${escapeHtml(b.url || "#")}" style="display:inline-block;background:#171717;color:#fafafa;text-decoration:none;font-weight:500;font-size:14px;padding:10px 20px;border-radius:8px;">${escapeHtml(b.content || "Read more")}</a></div>`;
        case "divider":
          return `<hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0;" />`;
        default:
          return "";
      }
    })
    .join("\n");

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head>
<body style="margin:0;padding:32px 16px;background:#fafafa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;border-radius:12px;padding:36px 32px;">
    ${body}
    <hr style="border:none;border-top:1px solid #e5e5e5;margin:32px 0 20px;" />
    <p style="font-size:12px;color:#737373;margin:0;">
      Sent by <strong>${escapeHtml(newsletterName)}</strong> · <a href="{{unsubscribe_url}}" style="color:#737373;text-decoration:underline;">One-click unsubscribe</a>
    </p>
  </div>
</body>
</html>`;
}

export async function dispatchEmail(opts: {
  to: string;
  from: string;
  subject: string;
  html: string;
}): Promise<{ delivered: boolean; mode: "smtp" | "local-outbox"; messageId?: string }> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT || 587) === 465,
        auth: { user, pass },
      });
      const info = await transporter.sendMail({
        from: opts.from,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
        headers: {
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      });
      return { delivered: true, mode: "smtp", messageId: info.messageId };
    } catch (err) {
      console.error("SMTP send failed, falling back to local log:", err);
      return { delivered: false, mode: "smtp" };
    }
  }

  // Zero-config local delivery mode: recorded in EmailLog table for instant dev/demo testing
  return { delivered: true, mode: "local-outbox", messageId: `local-${Date.now()}` };
}
