import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { NewTemplateButton } from "./new-template-button";
import { PLAN_LIMITS } from "@/lib/plans";
import { TemplateCard } from "./template-card";

export const metadata = { title: "My templates" };

export default async function TemplatesPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [templates, user] = await Promise.all([
    prisma.template.findMany({
      where: { userId: session.user.id, deletedAt: null },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        name: true,
        slug: true,
        category: true,
        description: true,
        updatedAt: true,
      },
    }),
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { plan: true },
    }),
  ]);

  const limit = PLAN_LIMITS[user?.plan ?? "FREE"].templates;

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-[1.75rem] text-text-primary">
              My Templates
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Your email templates. Create, edit, and export.
              {limit && (
                <span className="ml-2 text-text-muted">
                  ({templates.length}/{limit} used)
                </span>
              )}
            </p>
          </div>
          <NewTemplateButton
            disabled={limit !== null && templates.length >= limit}
            disabledReason="Plan limit reached. Delete a template to create another."
          />
        </div>

        {/* Templates grid */}
        {templates.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border py-20 text-center">
            <svg
              className="mb-4 h-12 w-12 text-text-muted opacity-40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 5 9-5" />
            </svg>
            <p className="text-sm font-medium text-text-secondary">
              No templates yet
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Create one from scratch or clone from the{" "}
              <Link href="/gallery" className="text-accent hover:underline">
                gallery
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((t) => (
              <TemplateCard
                key={t.id}
                id={t.id}
                name={t.name}
                category={t.category}
                description={t.description}
                updatedAt={t.updatedAt}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
