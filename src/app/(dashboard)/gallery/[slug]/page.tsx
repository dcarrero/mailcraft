import { notFound } from "next/navigation";
import { render } from "@react-email/render";
import Link from "next/link";
import { REPO_URL } from "@/lib/site";
import { getGalleryTemplateBySlug } from "@/lib/templates/loader";
import { CATEGORY_COLORS, categoryLabel } from "@/lib/templates/types";
import { getT } from "@/lib/i18n/server";
import { PreviewPanel } from "./preview-panel";
import { CloneButton } from "./clone-button";
import { AutoIframe } from "./auto-iframe";

interface TemplatePreviewPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: TemplatePreviewPageProps) {
  const { slug } = await params;
  const [template, t] = await Promise.all([getGalleryTemplateBySlug(slug), getT()]);
  return { title: template ? t("{name} template", { name: template.metadata.name }) : t("Template not found") };
}

export default async function TemplatePreviewPage({
  params,
}: TemplatePreviewPageProps) {
  const { slug } = await params;
  const template = await getGalleryTemplateBySlug(slug);

  if (!template) notFound();
  const t = await getT();

  const { metadata, component: Component } = template;
  const colors = CATEGORY_COLORS[metadata.category] ?? CATEGORY_COLORS.minimal;

  const element = <Component />;
  let html: string;
  try {
    html = await render(element);
  } catch {
    html = "<p>Error rendering template</p>";
  }

  return (
    <div className="flex h-full gap-6">
      {/* Preview panel */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <Link
            href="/gallery"
            className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            {t("Gallery")}
          </Link>
          <PreviewPanel />
        </div>

        {/* Email preview */}
        <div className="flex-1 overflow-auto bg-border-muted p-8">
          <AutoIframe html={html} title={metadata.name} width={600} />
        </div>
      </div>

      {/* Info panel */}
      <div className="flex w-80 shrink-0 flex-col gap-5 rounded-[var(--radius-md)] border border-border bg-surface p-5">
        {/* Template info */}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[1.375rem] text-text-primary">
            {metadata.name}
          </h1>
          <span
            className="w-fit rounded-full px-2 py-0.5 text-[11px] font-medium capitalize"
            style={{ backgroundColor: colors.bg, color: colors.text }}
          >
            {t(categoryLabel(metadata.category))}
          </span>
          <p className="text-sm leading-relaxed text-text-secondary">
            {metadata.description}
          </p>
        </div>

        {/* Divider */}
        <hr className="border-border-muted" />

        {/* Metadata */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-text-muted">{t("Category")}</span>
            <span className="text-[13px] font-medium capitalize text-text-primary">
              {t(categoryLabel(metadata.category))}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-text-muted">{t("Tags")}</span>
            <span className="text-[13px] font-medium text-text-primary">
              {metadata.tags.slice(0, 3).join(", ")}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-text-muted">{t("Responsive")}</span>
            <span className="text-[13px] font-medium text-success">{t("Yes")}</span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-border-muted" />

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2">
          <CloneButton slug={metadata.slug} name={metadata.name} />
          <a
            href={`${REPO_URL}/blob/main/src/lib/templates/gallery/${metadata.slug}.tsx`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-border py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-border-muted hover:text-text-primary"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            {t("View code on GitHub")}
          </a>
        </div>
      </div>
    </div>
  );
}
