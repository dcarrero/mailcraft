"use client";

import { useState, useTransition } from "react";
import { updateProfile } from "@/lib/settings/actions";

interface SettingsFormProps {
  user: {
    name: string | null;
    email: string;
    plan: string;
    createdAt: string;
  };
}

const PLAN_STYLES: Record<string, { bg: string; text: string }> = {
  FREE: { bg: "bg-border-muted", text: "text-text-secondary" },
  PRO: { bg: "bg-accent-light", text: "text-accent" },
  TEAM: { bg: "bg-success-light", text: "text-success" },
};

export function SettingsForm({ user }: SettingsFormProps) {
  const [name, setName] = useState(user.name ?? "");
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleSave() {
    setFeedback(null);
    startTransition(async () => {
      try {
        const result = await updateProfile(name);
        if (result.error) {
          setFeedback({ type: "error", message: result.error });
        } else {
          setFeedback({ type: "success", message: "Profile updated successfully." });
        }
      } catch {
        setFeedback({ type: "error", message: "Could not save. Your session may have expired: reload the page." });
      }
    });
  }

  const planStyle = PLAN_STYLES[user.plan] ?? PLAN_STYLES.FREE;
  const memberSince = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="flex flex-col gap-6">
      {/* Profile section */}
      <div className="rounded-[var(--radius-md)] border border-border bg-surface p-6">
        <h2 className="text-[15px] font-semibold text-text-primary">
          Profile
        </h2>
        <p className="mt-1 text-sm text-text-muted">
          Your personal information.
        </p>

        <div className="mt-5 flex flex-col gap-4 max-w-md">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="name"
              className="text-sm font-medium text-text-secondary"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Your name"
            />
          </div>

          {/* Email (read-only) */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-text-secondary"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={user.email}
              disabled
              className="rounded-[var(--radius-sm)] border border-border-muted bg-border-muted/30 px-3 py-2 text-sm text-text-muted cursor-not-allowed"
            />
          </div>

          {/* Save button + feedback */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={handleSave}
              disabled={isPending}
              className="rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {isPending ? "Saving..." : "Save changes"}
            </button>

            {feedback && (
              <span
                role={feedback.type === "error" ? "alert" : "status"}
                className={`text-sm ${
                  feedback.type === "success"
                    ? "text-success"
                    : "text-error"
                }`}
              >
                {feedback.message}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Account section */}
      <div className="rounded-[var(--radius-md)] border border-border bg-surface p-6">
        <h2 className="text-[15px] font-semibold text-text-primary">
          Account
        </h2>
        <p className="mt-1 text-sm text-text-muted">
          Your subscription and account details.
        </p>

        <div className="mt-5 flex flex-col gap-3 max-w-md">
          {/* Plan */}
          <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-border-muted px-4 py-3">
            <span className="text-sm text-text-secondary">Plan</span>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${planStyle.bg} ${planStyle.text}`}
            >
              {user.plan}
            </span>
          </div>

          {/* Member since */}
          <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-border-muted px-4 py-3">
            <span className="text-sm text-text-secondary">Member since</span>
            <span className="text-sm text-text-primary">{memberSince}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
