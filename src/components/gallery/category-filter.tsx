"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/templates/types";
import { useT } from "@/lib/i18n/client";

export function CategoryFilter() {
  const t = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("category") ?? "all";

  function setCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    router.push(`/gallery?${params.toString()}`);
  }

  return (
    <div role="group" aria-label={t("Filter by category")} className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          type="button"
          aria-pressed={active === cat.value}
          onClick={() => setCategory(cat.value)}
          className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-100 ${
            active === cat.value
              ? "bg-accent text-text-inverse"
              : "border border-border text-text-secondary hover:bg-border-muted hover:text-text-primary"
          }`}
        >
          {t(cat.label)}
        </button>
      ))}
    </div>
  );
}
