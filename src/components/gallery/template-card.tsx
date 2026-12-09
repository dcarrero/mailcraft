"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORY_COLORS, categoryLabel } from "@/lib/templates/types";
import { useT } from "@/lib/i18n/client";

interface TemplateCardProps {
  name: string;
  slug: string;
  description: string;
  category: string;
}

export function TemplateCard({
  name,
  slug,
  description,
  category,
}: TemplateCardProps) {
  const t = useT();
  const colors = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.minimal;
  const [loaded, setLoaded] = useState(false);

  return (
    <Link
      href={`/gallery/${slug}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface transition-shadow duration-200 hover:shadow-md"
    >
      {/* Thumbnail */}
      <div
        className="relative h-[200px] overflow-hidden"
        style={{
          background: `linear-gradient(to bottom, ${colors.gradient}, #FFFFFF)`,
        }}
      >
        {/* Loading placeholder — visible until iframe loads */}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="h-12 w-12 opacity-[0.15] transition-opacity duration-200 group-hover:opacity-25"
              viewBox="0 0 24 24"
              fill="none"
              stroke={colors.text}
              strokeWidth="1.5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 5 9-5" />
            </svg>
          </div>
        )}

        {/* Scaled iframe preview — centered */}
        <div
          className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden"
        >
          <div
            style={{
              width: "600px",
              height: "500px",
              transform: "scale(0.38)",
              transformOrigin: "top center",
            }}
          >
          <iframe
            src={`/api/gallery-preview/${slug}`}
            title={name}
            sandbox=""
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            onLoad={() => setLoaded(true)}
            className="border-0"
            style={{
              width: "600px",
              height: "500px",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1.5">
          {/* Badge */}
          <span
            className="w-fit rounded-full px-2 py-0.5 text-[11px] font-medium capitalize"
            style={{ backgroundColor: colors.bg, color: colors.text }}
          >
            {t(categoryLabel(category))}
          </span>
          <h3 className="text-[15px] font-semibold text-text-primary">
            {name}
          </h3>
          <p className="text-[13px] leading-relaxed text-text-muted">
            {description}
          </p>
        </div>

        {/* Button */}
        <div className="mt-auto flex items-center justify-center rounded-[var(--radius-sm)] border border-border py-2 text-[13px] font-medium text-text-secondary transition-colors duration-100 group-hover:border-accent group-hover:text-accent">
          {t("Use this template")}
        </div>
      </div>
    </Link>
  );
}
