import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { getLocale, getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Dashboard") };
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userId = session.user.id;
  const [t, locale] = await Promise.all([getT(), getLocale()]);

  const [user, templateCount, exportCount, brandKitCount, recentTemplates] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { name: true },
      }),
      prisma.template.count({
        where: { userId, deletedAt: null },
      }),
      prisma.exportLog.count({
        where: { userId },
      }),
      prisma.brandKit.count({
        where: { userId, deletedAt: null },
      }),
      prisma.template.findMany({
        where: { userId, deletedAt: null },
        orderBy: { updatedAt: "desc" },
        take: 5,
        select: { id: true, name: true, updatedAt: true },
      }),
    ]);

  const displayName = user?.name || session.user.name;

  const stats = [
    {
      label: t("Templates"),
      value: templateCount,
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 16 16" fill="none">
          <rect
            x="2"
            y="1.5"
            width="12"
            height="13"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 5h6M5 8h6M5 11h3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      label: t("Exports"),
      value: exportCount,
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2v8M5 7l3 3 3-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 11v2.5h12V11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: t("Brand Kits"),
      value: brandKitCount,
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4 12.5c.8-2 2.3-3 4-3s3.2 1 4 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      label: t("Gallery"),
      value: t("Browse"),
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 16 16" fill="none">
          <rect
            x="1.5"
            y="2.5"
            width="5.5"
            height="11"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="9"
            y="2.5"
            width="5.5"
            height="11"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ),
      href: "/gallery",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-[1.75rem] text-text-primary">
            {displayName ? t("Welcome back, {name}", { name: displayName }) : t("Welcome back")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("Here's an overview of your MailCraft workspace.")}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const content = (
              <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-4 transition-shadow duration-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </span>
                  <span className="text-text-muted opacity-60">
                    {stat.icon}
                  </span>
                </div>
                <span className="text-2xl font-semibold text-text-primary">
                  {stat.value}
                </span>
              </div>
            );

            if (stat.href) {
              return (
                <Link key={stat.label} href={stat.href} className="group">
                  {content}
                </Link>
              );
            }

            return <div key={stat.label}>{content}</div>;
          })}
        </div>

        {/* Recent templates */}
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            {t("Recent Templates")}
          </h2>
          {recentTemplates.length === 0 ? (
            <div className="mt-3 flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border py-12 text-center">
              <p className="text-sm text-text-muted">
                {t("No templates yet.")}{" "}
                <Link
                  href="/gallery"
                  className="text-accent hover:underline"
                >
                  {t("Browse the gallery")}
                </Link>{" "}
                {t("or create one from scratch.")}
              </p>
            </div>
          ) : (
            <div className="mt-3 overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface">
              {recentTemplates.map((tpl, i) => (
                <Link
                  key={tpl.id}
                  href={`/templates/${tpl.id}/edit`}
                  className={`flex items-center justify-between px-4 py-3 transition-colors hover:bg-border-muted/30 ${
                    i < recentTemplates.length - 1
                      ? "border-b border-border-muted"
                      : ""
                  }`}
                >
                  <span className="text-sm font-medium text-text-primary">
                    {tpl.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-text-muted">
                      {new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }).format(tpl.updatedAt)}
                    </span>
                    <span className="text-xs font-medium text-accent">
                      {t("Edit")}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            {t("Quick Actions")}
          </h2>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href="/templates"
              className="rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {t("New template")}
            </Link>
            <Link
              href="/gallery"
              className="rounded-[var(--radius-sm)] border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-border-muted hover:text-text-primary"
            >
              {t("Browse gallery")}
            </Link>
            <Link
              href="/brand-kit"
              className="rounded-[var(--radius-sm)] border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-border-muted hover:text-text-primary"
            >
              {t("Brand kit")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
