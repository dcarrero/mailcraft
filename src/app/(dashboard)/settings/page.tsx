import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { SettingsForm } from "@/components/settings/settings-form";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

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
            Settings
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your account, subscription, and preferences.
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
      </div>
    </div>
  );
}
