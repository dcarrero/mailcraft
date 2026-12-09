import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { TemplateEditor } from "@/components/editor/template-editor";
import type { EmailDocument } from "@/components/editor/visual/types";

export const metadata = { title: "Editor" };

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditTemplatePage({ params }: EditPageProps) {
  const session = await auth();
  if (!session?.user?.id) notFound();

  const { id } = await params;

  const [template, brandKits] = await Promise.all([
    prisma.template.findUnique({
      where: { id, userId: session.user.id, deletedAt: null },
      select: {
        id: true,
        name: true,
        codeJsx: true,
        visualJson: true,
        brandKitId: true,
      },
    }),
    prisma.brandKit.findMany({
      where: { userId: session.user.id, deletedAt: null },
      select: {
        id: true,
        name: true,
        primaryColor: true,
        secondaryColor: true,
        fontFamily: true,
        logoUrl: true,
      },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!template) notFound();

  return (
    <div className="flex h-[calc(100vh-56px)] w-full flex-col">
      <TemplateEditor
        templateId={template.id}
        templateName={template.name}
        initialVisualJson={template.visualJson as EmailDocument | null}
        initialCode={template.codeJsx ?? ""}
        brandKits={brandKits}
        initialBrandKitId={template.brandKitId}
      />
    </div>
  );
}
