"use client";

import { useState, useId } from "react";
import {
  createBrandKit,
  updateBrandKit,
  deleteBrandKit,
  type BrandKitData,
} from "@/lib/brand-kit/actions";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/translate";

// ─── Preset Brand Kits ──────────────────────────────────

interface PresetKit {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  description: string;
}

const PRESETS: PresetKit[] = [
  // ── Tech & SaaS ──
  { name: "Startup Modern", primaryColor: "#6366F1", secondaryColor: "#1E1B4B", fontFamily: "Inter, sans-serif", description: msg("Indigo & navy — tech-forward and clean") },
  { name: "Developer Dark", primaryColor: "#22D3EE", secondaryColor: "#0F172A", fontFamily: "'JetBrains Mono', monospace", description: msg("Cyan & slate — code-first aesthetic") },
  { name: "SaaS Purple", primaryColor: "#8B5CF6", secondaryColor: "#2E1065", fontFamily: "Inter, sans-serif", description: msg("Violet & deep purple — modern SaaS") },
  // ── Business & Corporate ──
  { name: "Corporate Blue", primaryColor: "#2563EB", secondaryColor: "#1E3A5F", fontFamily: "Arial, sans-serif", description: msg("Classic blue & navy — professional") },
  { name: "Finance Slate", primaryColor: "#0F766E", secondaryColor: "#1E293B", fontFamily: "'IBM Plex Sans', sans-serif", description: msg("Teal & slate — trustworthy fintech") },
  { name: "Consulting Gray", primaryColor: "#374151", secondaryColor: "#111827", fontFamily: "'Source Sans Pro', sans-serif", description: msg("Charcoal — serious and polished") },
  // ── Commerce & Retail ──
  { name: "Warm Commerce", primaryColor: "#E85D3A", secondaryColor: "#1A1A1A", fontFamily: "'Playfair Display', serif", description: msg("Coral & charcoal — friendly retail") },
  { name: "Fashion Noir", primaryColor: "#000000", secondaryColor: "#57534E", fontFamily: "'Cormorant Garamond', serif", description: msg("Black & stone — luxury fashion") },
  { name: "Fresh Market", primaryColor: "#EA580C", secondaryColor: "#431407", fontFamily: "'Nunito', sans-serif", description: msg("Orange & dark — food & lifestyle") },
  // ── Nature & Wellness ──
  { name: "Nature Green", primaryColor: "#16A34A", secondaryColor: "#14532D", fontFamily: "'Lora', serif", description: msg("Green & forest — organic wellness") },
  { name: "Ocean Teal", primaryColor: "#0D9488", secondaryColor: "#134E4A", fontFamily: "'Open Sans', sans-serif", description: msg("Teal & cyan — calm and fresh") },
  { name: "Desert Sand", primaryColor: "#D97706", secondaryColor: "#78350F", fontFamily: "'Libre Baskerville', serif", description: msg("Amber & brown — earthy warmth") },
  // ── Creative & Bold ──
  { name: "Bold Pink", primaryColor: "#DB2777", secondaryColor: "#4A044E", fontFamily: "'Poppins', sans-serif", description: msg("Magenta & plum — energetic") },
  { name: "Electric Lime", primaryColor: "#65A30D", secondaryColor: "#1A2E05", fontFamily: "'Space Grotesk', sans-serif", description: msg("Lime & forest — bold and fresh") },
  { name: "Sunset Gradient", primaryColor: "#F59E0B", secondaryColor: "#7C2D12", fontFamily: "'Montserrat', sans-serif", description: msg("Amber & rust — warm energy") },
  // ── Minimal & Premium ──
  { name: "Minimal Mono", primaryColor: "#18181B", secondaryColor: "#3F3F46", fontFamily: "Helvetica, sans-serif", description: msg("Black & grey — ultra minimal") },
  { name: "Luxury Gold", primaryColor: "#B45309", secondaryColor: "#1C1917", fontFamily: "'Cormorant Garamond', serif", description: msg("Amber & dark — premium elegant") },
  { name: "Paper White", primaryColor: "#6B7280", secondaryColor: "#374151", fontFamily: "'Merriweather', serif", description: msg("Gray tones — editorial clean") },
  // ── Fun & Playful ──
  { name: "Candy Pop", primaryColor: "#EC4899", secondaryColor: "#7E22CE", fontFamily: "'Quicksand', sans-serif", description: msg("Pink & purple — fun and playful") },
  { name: "Sky Blue", primaryColor: "#0EA5E9", secondaryColor: "#0C4A6E", fontFamily: "'Rubik', sans-serif", description: msg("Blue & navy — friendly and open") },
];

const FONT_OPTIONS = [
  // System safe fonts (always work)
  "Arial, sans-serif",
  "Helvetica, sans-serif",
  "Georgia, serif",
  "Verdana, sans-serif",
  "Trebuchet MS, sans-serif",
  "Times New Roman, serif",
  "Courier New, monospace",
  // Google Fonts (loaded via @import in email, fallback to system)
  "Inter, sans-serif",
  "'Open Sans', sans-serif",
  "'Roboto', sans-serif",
  "'Lato', sans-serif",
  "'Poppins', sans-serif",
  "'Montserrat', sans-serif",
  "'Nunito', sans-serif",
  "'Source Sans Pro', sans-serif",
  "'IBM Plex Sans', sans-serif",
  "'Rubik', sans-serif",
  "'Space Grotesk', sans-serif",
  "'Quicksand', sans-serif",
  "'Playfair Display', serif",
  "'Lora', serif",
  "'Merriweather', serif",
  "'Libre Baskerville', serif",
  "'Cormorant Garamond', serif",
  "'JetBrains Mono', monospace",
  // Project fonts
  "Instrument Sans, sans-serif",
  "Instrument Serif, serif",
];

interface BrandKitListProps {
  initialKits: BrandKitData[];
}

export function BrandKitList({ initialKits }: BrandKitListProps) {
  const t = useT();
  const [kits, setKits] = useState(initialKits);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [cloning, setCloning] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  /** Run a server action and surface its error instead of failing silently. */
  async function run<T extends { error?: string }>(action: () => Promise<T>): Promise<T | null> {
    setActionError(null);
    try {
      const result = await action();
      if (result.error) setActionError(result.error);
      return result;
    } catch {
      setActionError(t("Something went wrong. Your session may have expired: reload the page."));
      return null;
    }
  }

  async function clonePreset(preset: PresetKit) {
    setCloning(preset.name);
    const result = await run(() => createBrandKit({
      name: preset.name,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      fontFamily: preset.fontFamily,
    }));
    if (result && !result.error && result.id) {
      setKits((prev) => [{
        id: result.id!,
        name: preset.name,
        primaryColor: preset.primaryColor,
        secondaryColor: preset.secondaryColor,
        logoUrl: null,
        fontFamily: preset.fontFamily,
        footerHtml: null,
        createdAt: new Date(),
      }, ...prev]);
      setEditingId(result.id!);
    }
    setCloning(null);
  }

  return (
    <div className="flex flex-col gap-8">
      {actionError && (
        <p role="alert" className="rounded-[var(--radius-sm)] bg-error-light px-3 py-2 text-sm text-error">
          {actionError}
        </p>
      )}
      {/* Preset templates */}
      {kits.length === 0 && !showForm && (
        <>
          <div className="flex flex-col gap-3">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">{t("Start from a preset")}</h2>
              <p className="text-xs text-text-muted">{t("Clone and customize to match your brand")}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => clonePreset(preset)}
                  disabled={cloning !== null}
                  className="group flex flex-col gap-2 rounded-[var(--radius-md)] border border-border p-3 text-left transition-all hover:border-accent hover:shadow-sm disabled:opacity-50"
                >
                  {/* Color bar */}
                  <div className="flex h-8 w-full overflow-hidden rounded">
                    <div className="flex-1" style={{ backgroundColor: preset.primaryColor }} />
                    <div className="flex-1" style={{ backgroundColor: preset.secondaryColor }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-text-primary group-hover:text-accent">{preset.name}</p>
                    <p className="text-[10px] text-text-muted">{t(preset.description)}</p>
                  </div>
                  {/* Font preview */}
                  <p className="text-[10px] text-text-muted" style={{ fontFamily: preset.fontFamily }}>
                    {preset.fontFamily.split(",")[0]}
                  </p>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">{t("or create from scratch")}</span>
            <div className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      {/* Your kits header + preset browser when kits exist */}
      {kits.length > 0 && (
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">{t("Your Brand Kits")}</h2>
          <PresetBrowser onClone={clonePreset} cloning={cloning} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {kits.map((kit) => (
          editingId === kit.id ? (
            <BrandKitForm
              key={kit.id}
              initial={kit}
              onSave={async (data) => {
                const result = await run(() => updateBrandKit(kit.id, data));
                if (result && !result.error) {
                  setKits((prev) => prev.map((k) => k.id === kit.id ? { ...k, ...data } : k));
                  setEditingId(null);
                }
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <BrandKitCard
              key={kit.id}
              kit={kit}
              onEdit={() => setEditingId(kit.id)}
              onDelete={async () => {
                const result = await run(() => deleteBrandKit(kit.id));
                if (result && !result.error) {
                  setKits((prev) => prev.filter((k) => k.id !== kit.id));
                }
              }}
            />
          )
        ))}

        {/* New kit form */}
        {showForm && (
          <BrandKitForm
            onSave={async (data) => {
              const result = await run(() => createBrandKit(data));
              if (result && !result.error && result.id) {
                setKits((prev) => [{
                  id: result.id!,
                  ...data,
                  primaryColor: data.primaryColor ?? null,
                  secondaryColor: data.secondaryColor ?? null,
                  logoUrl: data.logoUrl ?? null,
                  fontFamily: data.fontFamily ?? null,
                  footerHtml: data.footerHtml ?? null,
                  createdAt: new Date(),
                }, ...prev]);
                setShowForm(false);
              }
            }}
            onCancel={() => setShowForm(false)}
          />
        )}
      </div>

      {/* Add button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="flex w-fit items-center gap-2 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {t("New Brand Kit")}
        </button>
      )}
    </div>
  );
}

// ─── Kit Card ────────────────────────────────────────────

// ─── Preset Browser (compact, for when kits exist) ───────

function PresetBrowser({
  onClone,
  cloning,
}: {
  onClone: (preset: PresetKit) => Promise<void>;
  cloning: string | null;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-border px-3 py-1.5 text-xs text-text-secondary transition-colors hover:bg-border-muted"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="13.5" cy="6.5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="13.5" cy="17.5" r="2.5" />
        </svg>
        {t("Browse presets")}
        <svg className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 w-80 rounded-[var(--radius-md)] border border-border bg-surface p-3 shadow-lg">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-text-muted">{t("Clone a preset")}</p>
          <div className="flex max-h-64 flex-col gap-1.5 overflow-y-auto">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={async () => { await onClone(preset); setOpen(false); }}
                disabled={cloning !== null}
                className="flex items-center gap-3 rounded-[var(--radius-sm)] p-2 text-left transition-colors hover:bg-border-muted disabled:opacity-50"
              >
                <div className="flex h-6 w-10 shrink-0 overflow-hidden rounded">
                  <div className="flex-1" style={{ backgroundColor: preset.primaryColor }} />
                  <div className="flex-1" style={{ backgroundColor: preset.secondaryColor }} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-text-primary">{preset.name}</p>
                  <p className="truncate text-[10px] text-text-muted">{t(preset.description)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Kit Card ────────────────────────────────────────────

function BrandKitCard({
  kit,
  onEdit,
  onDelete,
}: {
  kit: BrandKitData;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const t = useT();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">{kit.name}</h3>
          <p className="text-[11px] text-text-muted">
            {kit.fontFamily?.split(",")[0] ?? t("Default font")}
          </p>
        </div>
        <div className="flex gap-1">
          <button onClick={onEdit} className="rounded p-1 text-text-muted hover:bg-border-muted hover:text-text-primary" title={t("Edit")}>
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          {confirming ? (
            <button onClick={onDelete} className="rounded px-2 py-0.5 text-[10px] font-medium text-error hover:bg-error-light">
              {t("Confirm")}
            </button>
          ) : (
            <button onClick={() => setConfirming(true)} className="rounded p-1 text-text-muted hover:bg-border-muted hover:text-error" title={t("Delete")}>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Color swatches */}
      <div className="flex items-center gap-2">
        {kit.primaryColor && (
          <div className="flex items-center gap-1.5">
            <div className="h-6 w-6 rounded border border-border" style={{ backgroundColor: kit.primaryColor }} />
            <span className="font-mono text-[10px] text-text-muted">{kit.primaryColor}</span>
          </div>
        )}
        {kit.secondaryColor && (
          <div className="flex items-center gap-1.5">
            <div className="h-6 w-6 rounded border border-border" style={{ backgroundColor: kit.secondaryColor }} />
            <span className="font-mono text-[10px] text-text-muted">{kit.secondaryColor}</span>
          </div>
        )}
        {!kit.primaryColor && !kit.secondaryColor && (
          <span className="text-[11px] text-text-muted italic">{t("No colors set")}</span>
        )}
      </div>

      {/* Logo preview */}
      {kit.logoUrl && (
        <div className="flex h-10 items-center rounded bg-border-muted/30 px-3">
          <img src={kit.logoUrl} alt={t("Brand logo")} className="max-h-8 max-w-[120px] object-contain" />
        </div>
      )}
    </div>
  );
}

// ─── Kit Form ────────────────────────────────────────────

function BrandKitForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: BrandKitData;
  onSave: (data: { name: string; primaryColor?: string; secondaryColor?: string; logoUrl?: string; fontFamily?: string; footerHtml?: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const t = useT();
  const uid = useId();
  const [name, setName] = useState(initial?.name ?? "");
  const [primaryColor, setPrimaryColor] = useState(initial?.primaryColor ?? "#B8401F");
  const [secondaryColor, setSecondaryColor] = useState(initial?.secondaryColor ?? "#1A1A1A");
  const [logoUrl, setLogoUrl] = useState(initial?.logoUrl ?? "");
  const [fontFamily, setFontFamily] = useState(initial?.fontFamily ?? "Arial, sans-serif");
  const [footerHtml, setFooterHtml] = useState(initial?.footerHtml ?? "");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    await onSave({ name, primaryColor, secondaryColor, logoUrl, fontFamily, footerHtml });
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-[var(--radius-md)] border-2 border-accent/30 bg-surface p-4"
    >
      <h3 className="text-sm font-semibold text-text-primary">
        {initial ? t("Edit Brand Kit") : t("New Brand Kit")}
      </h3>

      {/* Name */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-name`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Name")}</label>
        <input
          id={`${uid}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("My Brand")}
          required
          className="rounded-[var(--radius-sm)] border border-border bg-bg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent"
        />
      </div>

      {/* Colors */}
      <div className="flex gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor={`${uid}-primary`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Primary Color")}</label>
          <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 focus-within:ring-2 focus-within:ring-accent">
            <input
              type="color"
              aria-label={t("Primary color picker")}
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-6 w-6 cursor-pointer rounded border-0 p-0"
            />
            <input
              id={`${uid}-primary`}
              type="text"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-full bg-transparent font-mono text-xs text-text-primary outline-none"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor={`${uid}-secondary`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Secondary Color")}</label>
          <div className="flex items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 focus-within:ring-2 focus-within:ring-accent">
            <input
              type="color"
              aria-label={t("Secondary color picker")}
              value={secondaryColor}
              onChange={(e) => setSecondaryColor(e.target.value)}
              className="h-6 w-6 cursor-pointer rounded border-0 p-0"
            />
            <input
              id={`${uid}-secondary`}
              type="text"
              value={secondaryColor}
              onChange={(e) => setSecondaryColor(e.target.value)}
              className="w-full bg-transparent font-mono text-xs text-text-primary outline-none"
            />
          </div>
        </div>
      </div>

      {/* Preview bar */}
      <div className="flex h-8 overflow-hidden rounded-[var(--radius-sm)] border border-border">
        <div className="flex flex-1 items-center justify-center text-[10px] font-semibold text-white" style={{ backgroundColor: primaryColor }}>
          {t("Primary")}
        </div>
        <div className="flex flex-1 items-center justify-center text-[10px] font-semibold text-white" style={{ backgroundColor: secondaryColor }}>
          {t("Secondary")}
        </div>
      </div>

      {/* Font */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-font`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Font Family")}</label>
        <select
          id={`${uid}-font`}
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="rounded-[var(--radius-sm)] border border-border bg-bg px-3 py-2 text-sm text-text-primary outline-none"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f} value={f}>{f.split(",")[0]}</option>
          ))}
        </select>
        <p className="text-[10px] text-text-muted" style={{ fontFamily }}>
          {t("The quick brown fox jumps over the lazy dog")}
        </p>
      </div>

      {/* Logo URL */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-logo`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Logo URL")}</label>
        <input
          id={`${uid}-logo`}
          type="text"
          value={logoUrl}
          onChange={(e) => setLogoUrl(e.target.value)}
          placeholder="https://example.com/logo.png"
          className="rounded-[var(--radius-sm)] border border-border bg-bg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent"
        />
        {/^https?:\/\//i.test(logoUrl) && (
          <div className="flex h-10 items-center rounded bg-border-muted/30 px-3">
            <img src={logoUrl} alt={t("Logo preview")} className="max-h-8 max-w-[160px] object-contain" />
          </div>
        )}
      </div>

      {/* Footer HTML */}
      <div className="flex flex-col gap-1">
        <label htmlFor={`${uid}-footer`} className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">{t("Footer HTML (optional)")}</label>
        <textarea
          id={`${uid}-footer`}
          value={footerHtml}
          onChange={(e) => setFooterHtml(e.target.value)}
          rows={3}
          placeholder={t("<p>© 2026 Company Inc. All rights reserved.</p>")}
          className="rounded-[var(--radius-sm)] border border-border bg-bg px-3 py-2 font-mono text-xs text-text-primary outline-none focus:border-accent"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving || !name.trim()}
          className="flex-1 rounded-[var(--radius-sm)] bg-accent py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {saving ? t("Saving...") : initial ? t("Update") : t("Create")}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-[var(--radius-sm)] border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-border-muted"
        >
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}
