import { Suspense } from "react";
import { getGalleryTemplatesByCategory } from "@/lib/templates/loader";
import { TemplateCard } from "@/components/gallery/template-card";
import { CategoryFilter } from "@/components/gallery/category-filter";
import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import type { T } from "@/lib/i18n/translate";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Template gallery") };
}

const PER_PAGE = 9;

interface GalleryPageProps {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const t = await getT();
  const category = params.category ?? "all";
  const query = params.q ?? "";
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  let templates = await getGalleryTemplatesByCategory(category);

  if (query) {
    const lower = query.toLowerCase();
    templates = templates.filter(
      (tpl) =>
        tpl.name.toLowerCase().includes(lower) ||
        tpl.description.toLowerCase().includes(lower) ||
        tpl.tags.some((tag) => tag.toLowerCase().includes(lower))
    );
  }

  const totalPages = Math.ceil(templates.length / PER_PAGE);
  const paginated = templates.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Build URL preserving existing params
  function pageUrl(p: number) {
    const sp = new URLSearchParams();
    if (category !== "all") sp.set("category", category);
    if (query) sp.set("q", query);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    return `/gallery${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-[1.75rem] text-text-primary">
              {t("Template Gallery")}
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              {t("Browse professionally designed email templates. Clone any to get started.")}
            </p>
          </div>
          <SearchBox defaultValue={query} category={category} t={t} />
        </div>

        {/* Filters */}
        <Suspense>
          <CategoryFilter />
        </Suspense>

        {/* Grid */}
        {templates.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-sm text-text-muted">
              {query ? t("No templates found for \"{query}\".", { query }) : t("No templates found.")}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {paginated.map((tpl) => (
                <TemplateCard
                  key={tpl.slug}
                  name={tpl.name}
                  slug={tpl.slug}
                  description={tpl.description}
                  category={tpl.category}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1 pt-2">
                {/* Previous */}
                {page > 1 ? (
                  <Link
                    href={pageUrl(page - 1)}
                    aria-label={t("Previous page")}
                    className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-sm text-text-secondary hover:bg-border-muted"
                  >
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </Link>
                ) : (
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center text-text-muted/30">
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </span>
                )}

                {/* Page numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={pageUrl(p)}
                    aria-label={t("Page {page}", { page: p })}
                    aria-current={p === page ? "page" : undefined}
                    className={`flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-sm font-medium transition-colors ${
                      p === page
                        ? "bg-accent text-white"
                        : "text-text-secondary hover:bg-border-muted"
                    }`}
                  >
                    {p}
                  </Link>
                ))}

                {/* Next */}
                {page < totalPages ? (
                  <Link
                    href={pageUrl(page + 1)}
                    aria-label={t("Next page")}
                    className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-sm text-text-secondary hover:bg-border-muted"
                  >
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Link>
                ) : (
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center text-text-muted/30">
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </span>
                )}
              </div>
            )}

            {/* Count */}
            <p className="text-center text-xs text-text-muted">
              {t("Showing {from}–{to} of {total} templates", {
                from: (page - 1) * PER_PAGE + 1,
                to: Math.min(page * PER_PAGE, templates.length),
                total: templates.length,
              })}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function SearchBox({ defaultValue, category, t }: { defaultValue: string; category: string; t: T }) {
  return (
    <form action="/gallery" method="GET" role="search">
      {category !== "all" && <input type="hidden" name="category" value={category} />}
      <div className="flex w-60 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-2 shadow-sm">
        <svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-text-muted"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="search"
          name="q"
          aria-label={t("Search templates")}
          defaultValue={defaultValue}
          placeholder={t("Search templates...")}
          className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>
    </form>
  );
}
