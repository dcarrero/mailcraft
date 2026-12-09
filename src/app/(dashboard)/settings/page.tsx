import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { SettingsForm } from "@/components/settings/settings-form";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Settings") };
}

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const t = await getT();
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      plan: true,
      createdAt: true,
    },
  });

  if (!user) redirect("/login");

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-[1.75rem] text-text-primary">
            {t("Settings")}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {t("Manage your account, subscription, and preferences.")}
          </p>
        </div>

        {/* Form (client component) */}
        <SettingsForm
          user={{
            name: user.name,
            email: user.email,
            plan: user.plan,
            createdAt: user.createdAt.toISOString(),
          }}
        />

        {/* Language */}
        <section aria-labelledby="settings-language" className="rounded-[var(--radius-md)] border border-border bg-surface p-6">
          <h2 id="settings-language" className="text-[15px] font-semibold text-text-primary">
            {t("Language")}
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            {t("Language of the interface. By default it follows your browser.")}
          </p>
          <LanguageSwitcher className="mt-4" />
        </section>
      </div>
    </div>
  );
}
