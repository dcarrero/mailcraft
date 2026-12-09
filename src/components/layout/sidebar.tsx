"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/translate";

const navigation = [
  {
    name: msg("Dashboard"),
    href: "/dashboard",
    icon: DashboardIcon,
  },
  {
    name: msg("Templates"),
    href: "/templates",
    icon: TemplatesIcon,
  },
  {
    name: msg("Gallery"),
    href: "/gallery",
    icon: GalleryIcon,
  },
  {
    name: msg("Brand Kit"),
    href: "/brand-kit",
    icon: BrandKitIcon,
  },
  {
    name: msg("Exports"),
    href: "/exports",
    icon: ExportsIcon,
  },
];

const bottomNavigation = [
  {
    name: msg("Settings"),
    href: "/settings",
    icon: SettingsIcon,
  },
  {
    name: msg("About"),
    href: "/about",
    icon: AboutIcon,
  },
];

type NavItem = (typeof navigation)[number];

function NavLink({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate?: () => void }) {
  const t = useT();
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={`flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-sm font-medium transition-colors duration-100 ${
        isActive
          ? "bg-accent-light text-accent"
          : "text-text-secondary hover:bg-border-muted hover:text-text-primary"
      }`}
    >
      <item.icon
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 ${isActive ? "text-accent" : "text-text-muted"}`}
      />
      {t(item.name)}
    </Link>
  );
}

function SidebarContent({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const t = useT();
  return (
    <>
      {/* Logo */}
      <div className="flex h-14 items-center px-5">
        <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-text-inverse">
              <path d="M2 4.5A2.5 2.5 0 014.5 2h7A2.5 2.5 0 0114 4.5v.42l-6 3.6-6-3.6V4.5z" fill="currentColor" />
              <path d="M2 6.08v5.42A2.5 2.5 0 004.5 14h7a2.5 2.5 0 002.5-2.5V6.08l-5.69 3.41a.75.75 0 01-.62 0L2 6.08z" fill="currentColor" />
            </svg>
          </div>
          <span className="font-display text-lg text-text-primary">
            Mail<span className="text-accent">Craft</span>
          </span>
        </Link>
      </div>

      <nav aria-label={t("Main")} className="flex flex-1 flex-col">
        <div className="flex-1 space-y-0.5 px-3 py-2">
          {navigation.map((item) => (
            <NavLink key={item.name} item={item} pathname={pathname} onNavigate={onNavigate} />
          ))}
        </div>
        <div className="space-y-0.5 border-t border-border-muted px-3 py-2">
          {bottomNavigation.map((item) => (
            <NavLink key={item.name} item={item} pathname={pathname} onNavigate={onNavigate} />
          ))}
        </div>
      </nav>
    </>
  );
}

export function Sidebar() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Desktop */}
      <aside className="hidden h-full w-[220px] shrink-0 flex-col border-r border-border bg-surface md:flex">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile: menu button + drawer */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("Open menu")}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="fixed left-3 top-2.5 z-30 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-text-secondary md:hidden"
      >
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside
            id="mobile-nav"
            aria-label={t("Menu")}
            className="relative flex h-full w-[260px] max-w-[85vw] flex-col border-r border-border bg-surface shadow-lg"
          >
            <button
              type="button"
              onClick={() => { setOpen(false); buttonRef.current?.focus(); }}
              aria-label={t("Close menu")}
              className="absolute right-2 top-2.5 flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] text-text-muted hover:bg-border-muted"
              autoFocus
            >
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <SidebarContent pathname={pathname} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}

// ─── Inline SVG Icons (minimal, no dependency) ────────

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function TemplatesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="1.5" width="12" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GalleryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="2.5" width="5.5" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="2.5" width="5.5" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function BrandKitIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 12.5c.8-2 2.3-3 4-3s3.2 1 4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ExportsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d="M8 2v8M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 11v2.5h12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function AboutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7v4M8 5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
