import { LoginForm } from "./login-form";
import { isDevLoginEnabled } from "@/lib/auth/config";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-accent">
            <svg
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
              className="text-text-inverse"
            >
              <path
                d="M2 4.5A2.5 2.5 0 014.5 2h7A2.5 2.5 0 0114 4.5v.42l-6 3.6-6-3.6V4.5z"
                fill="currentColor"
              />
              <path
                d="M2 6.08v5.42A2.5 2.5 0 004.5 14h7a2.5 2.5 0 002.5-2.5V6.08l-5.69 3.41a.75.75 0 01-.62 0L2 6.08z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className="font-display text-[1.75rem] text-text-primary">
            MailCraft
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Sign in to your account
          </p>
        </div>

        <LoginForm
          showDevLogin={isDevLoginEnabled()}
          showGoogle={!!process.env.AUTH_GOOGLE_ID}
          showGithub={!!process.env.AUTH_GITHUB_ID}
        />
      </div>
    </div>
  );
}
