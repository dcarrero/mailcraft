import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import { consumeRateLimits, envLimit, getClientIp } from "@/lib/rate-limit-db";
import { sendEmail } from "@/lib/email/send";
import { prisma } from "@/lib/db";
import { getSiteUrl } from "@/lib/site";
import { LOCALE_COOKIE, pickLocale, type Locale } from "@/lib/i18n/config";
import { messagesFor } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { makeT, type T } from "@/lib/i18n/translate";

/** Language of the person asking for the link: their saved choice or browser languages. */
async function requesterLocale(request?: Request): Promise<Locale> {
  if (!request) return getLocale();
  const cookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((c) => c.trim().split("="))
    .find(([name]) => name === LOCALE_COOKIE)?.[1];
  return pickLocale(cookie, request.headers.get("accept-language"));
}

function brandedMagicLinkHtml(url: string, t: T, locale: Locale): string {
  return `
<!DOCTYPE html>
<html lang="${locale}">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background-color:#FAFAF8;font-family:Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px">
    <tr>
      <td align="center">
        <table width="480" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:12px;border:1px solid #E5E5E3;overflow:hidden">
          <tr>
            <td style="padding:32px 40px 24px;text-align:center">
              <div style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:10px;background-color:#B8401F">
                <span style="font-size:20px;color:#FFFFFF">&#9993;</span>
              </div>
              <h1 style="margin:16px 0 0;font-size:22px;font-weight:700;color:#1A1A1A">${t("Sign in to MailCraft")}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 16px;text-align:center">
              <p style="margin:0;font-size:15px;line-height:24px;color:#4B4B4B">
                ${t("Click the button below to sign in to your account. This link expires in 24 hours.")}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 40px 32px;text-align:center">
              <a href="${url}" style="display:inline-block;padding:14px 32px;background-color:#B8401F;color:#FFFFFF;font-size:16px;font-weight:700;text-decoration:none;border-radius:8px">
                ${t("Sign in to MailCraft")}
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:0 40px 24px;text-align:center">
              <p style="margin:0;font-size:12px;line-height:18px;color:#9CA3AF">
                ${t("If you didn't request this, you can safely ignore this email.")}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 40px;border-top:1px solid #F0F0EE;text-align:center">
              <p style="margin:0;font-size:11px;color:#9CA3AF">
                <a href="${getSiteUrl()}" style="color:#B8401F;text-decoration:none;font-weight:600">MailCraft</a> — ${t("Build beautiful emails, visually.")}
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

/**
 * The dev login lets anyone sign in as any email. It is only enabled when
 * ENABLE_DEV_LOGIN=true AND the app is not a production build.
 */
export function isDevLoginEnabled(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.ENABLE_DEV_LOGIN === "true";
}

function getProviders() {
  const providers = [];

  // OAuth providers (only if configured)
  if (process.env.AUTH_GOOGLE_ID) providers.push(Google);
  if (process.env.AUTH_GITHUB_ID) providers.push(GitHub);

  // Email provider with rate limiting + branded template
  providers.push({
    id: "email",
    name: "Email",
    type: "email" as const,
    sendVerificationRequest: async ({
      identifier,
      url,
      request,
    }: {
      identifier: string;
      url: string;
      request?: Request;
    }) => {
      // Rate limits, persisted in the database so they survive restarts.
      // The global cap protects the email provider's daily quota.
      const email = identifier.trim().toLowerCase();
      const ip = getClientIp(request?.headers);
      const MIN = 60 * 1000;
      const DAY = 24 * 60 * MIN;
      // The global cap only applies to addresses without an account, so
      // nobody can lock existing users out by burning it with fake sign-ups.
      const known = await prisma.user.findFirst({
        where: { email: { equals: email, mode: "insensitive" }, deletedAt: null },
        select: { id: true },
      });
      const exceeded = await consumeRateLimits([
        { key: `magic:email:${email}`, max: 3, windowMs: 15 * MIN },
        { key: `magic:email:${email}`, max: 10, windowMs: DAY },
        { key: `magic:ip:${ip}`, max: 10, windowMs: 60 * MIN },
        { key: `magic:ip:${ip}`, max: 30, windowMs: DAY },
        ...(known
          ? []
          : [{ key: "magic:global", max: envLimit("MAGIC_LINK_DAILY_LIMIT", 80), windowMs: DAY }]),
      ]);
      if (exceeded) {
        console.warn(`Magic link rate limit hit: ${exceeded.key.startsWith("magic:email:") ? "magic:email" : exceeded.key}`);
        throw new Error("Too many sign-in attempts. Please try again later.");
      }

      // Written in the requester's language (English if unknown)
      const locale = await requesterLocale(request);
      const t = makeT(messagesFor(locale));

      // Send via best available method (SMTP > Resend > console)
      await sendEmail({
        to: identifier,
        subject: t("Sign in to MailCraft"),
        html: brandedMagicLinkHtml(url, t, locale),
      });
    },
  });

  // Dev-only: instant login with any email (no magic link needed).
  // Needs BOTH a non-production build and an explicit opt-in flag.
  if (isDevLoginEnabled()) {
    providers.push(
      Credentials({
        id: "dev-login",
        name: "Dev Login",
        credentials: {
          email: { label: "Email", type: "email" },
        },
        authorize: async (credentials) => {
          const email = credentials?.email as string;
          if (!email) return null;
          return { id: email, email, name: email.split("@")[0] };
        },
      })
    );
  }

  return providers;
}

export const authConfig = {
  providers: getProviders(),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    verifyRequest: "/login/verify",
    error: "/login",
  },
} satisfies NextAuthConfig;
