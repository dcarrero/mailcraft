import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { getLocale, getT } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/translate";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Exports") };
}

const DESTINATION_LABELS: Record<string, string> = {
  HTML_DOWNLOAD: msg("HTML Download"),
  GMAIL_DRAFT: msg("Gmail Draft"),
  OUTLOOK: "Outlook",
  MAILCHIMP: "Mailchimp",
  SENDGRID: "SendGrid",
  BREVO: "Brevo",
  RESEND: "Resend",
  SMTP_TEST: msg("Test Email"),
  API: "API",
};

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  SUCCESS: { bg: "bg-success-light", text: "text-success" },
  PENDING: { bg: "bg-warning-light", text: "text-[#A16207]" },
  FAILED: { bg: "bg-error-light", text: "text-error" },
};

const STATUS_LABELS: Record<string, string> = {
  SUCCESS: msg("Success"),
  PENDING: msg("Pending"),
  FAILED: msg("Failed"),
};

export default async function ExportsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [t, locale] = await Promise.all([getT(), getLocale()]);
  const exports = await prisma.exportLog.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      template: { select: { name: true } },
    },
  });

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="font-display text-[1.75rem] text-text-primary">
            {t("Export History")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("Track all your template exports and integration sends.")}
          </p>
        </div>

        {exports.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border py-20 text-center">
            <svg
              className="mb-4 h-12 w-12 text-text-muted opacity-40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            <p className="text-sm font-medium text-text-secondary">
              {t("No exports yet")}
            </p>
            <p className="mt-1 text-sm text-text-muted">
              {t("Open a template and click Export to get started.")}
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-border-muted/30">
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {t("Template")}
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {t("Destination")}
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {t("Status")}
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {t("Date")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {exports.map((exp) => {
                  const statusStyle =
                    STATUS_STYLES[exp.status] ?? STATUS_STYLES.PENDING;
                  return (
                    <tr
                      key={exp.id}
                      className="border-b border-border-muted last:border-0"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-text-primary">
                        {exp.template.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-text-secondary">
                        {DESTINATION_LABELS[exp.destination] ? t(DESTINATION_LABELS[exp.destination]) : exp.destination}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyle.bg} ${statusStyle.text}`}
                        >
                          {STATUS_LABELS[exp.status] ? t(STATUS_LABELS[exp.status]) : exp.status.charAt(0) + exp.status.slice(1).toLowerCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-text-muted">
                        {new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        }).format(exp.createdAt)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
