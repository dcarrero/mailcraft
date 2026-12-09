"use client";

import { useState, useRef, useEffect } from "react";
import { signOut } from "next-auth/react";
import { useT } from "@/lib/i18n/client";

interface UserMenuProps {
  name: string;
  email: string;
  image?: string;
}

export function UserMenu({ name, email, image }: UserMenuProps) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="user-menu"
        aria-label={t("Account menu for {name}", { name })}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-[var(--radius-full)] px-2 py-1 transition-colors duration-100 hover:bg-border-muted"
      >
        {image ? (
          <img
            src={image}
            alt=""
            className="h-7 w-7 rounded-full"
          />
        ) : (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-text-inverse">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        <span className="hidden text-sm font-medium text-text-secondary sm:inline">{name}</span>
      </button>

      {open && (
        <div id="user-menu" className="absolute right-0 top-full z-40 mt-1 w-56 rounded-[var(--radius-md)] border border-border bg-surface py-1 shadow-md">
          <div className="border-b border-border-muted px-3 py-2">
            <p className="text-sm font-medium text-text-primary">{name}</p>
            <p className="text-xs text-text-muted">{email}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex w-full items-center px-3 py-2 text-sm text-text-secondary transition-colors duration-100 hover:bg-border-muted hover:text-text-primary"
          >
            {t("Sign out")}
          </button>
        </div>
      )}
    </div>
  );
}
