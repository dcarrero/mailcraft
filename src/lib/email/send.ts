import nodemailer from "nodemailer";
import { getEmailFrom } from "@/lib/site";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send an email using the best available method:
 * 1. SMTP (if SMTP_HOST is configured) — free, self-hosted
 * 2. Resend API (if AUTH_RESEND_KEY is configured) — managed service
 * 3. Console log (development fallback)
 */
export async function sendEmail({ to, subject, html }: SendEmailOptions): Promise<void> {
  // Priority 1: SMTP (self-hosted, free)
  if (process.env.SMTP_HOST) {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS ?? "",
          }
        : undefined,
    });

    await transport.sendMail({
      from: getEmailFrom(),
      to,
      subject,
      html,
    });
    return;
  }

  // Priority 2: Resend API
  if (process.env.AUTH_RESEND_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AUTH_RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: getEmailFrom(),
        to,
        subject,
        html,
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: "Unknown error" }));
      throw new Error(`Resend error: ${err.message}`);
    }
    return;
  }

  // Priority 3: Console (dev)
  console.log("\n" + "=".repeat(60));
  console.log(`  EMAIL to: ${to}`);
  console.log(`  Subject: ${subject}`);
  console.log(`  HTML length: ${html.length} chars`);
  // Development only: show links so magic links work without an email provider
  if (process.env.NODE_ENV !== "production") {
    for (const m of html.matchAll(/href="(https?:[^"]+)"/g)) console.log(`  Link: ${m[1].replace(/&amp;/g, "&")}`);
  }
  console.log("=".repeat(60) + "\n");
}
