"use client";

import { EmailBlock } from "./types";
import { useT } from "@/lib/i18n/client";

interface BlockRendererProps {
  block: EmailBlock;
  compact?: boolean;
}

// ─── Social Platform SVG Icons ────────────────────────

function SocialIcon({ platform, size = 18, color = "#FFFFFF" }: { platform: string; size?: number; color?: string }) {
  const s = size;
  switch (platform.toLowerCase()) {
    case "twitter":
    case "x":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    case "facebook":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "github":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "youtube":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color}>
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      // Fallback: first letter of platform in a circle
      return (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: s,
            height: s,
            fontSize: s * 0.5,
            fontWeight: 700,
            color,
            textTransform: "uppercase",
          }}
        >
          {platform[0]}
        </span>
      );
  }
}

// ─── Block Renderer ───────────────────────────────────

export function BlockRenderer({ block, compact }: BlockRendererProps) {
  const t = useT();
  // In compact mode (inside columns), use tighter padding
  const pad = (defaultPad: string) => compact ? "8px 12px" : defaultPad;

  switch (block.type) {
    // ── Content Blocks ──────────────────────────────

    case "text":
      return (
        <div
          style={{
            fontSize: block.fontSize ?? 16,
            color: block.color ?? "#4B4B4B",
            fontWeight: block.fontWeight ?? "normal",
            fontFamily: block.fontFamily,
            lineHeight: block.lineHeight ?? 1.6,
            letterSpacing: block.letterSpacing,
            textDecoration: block.textDecoration ?? "none",
            padding: pad(block.styles?.padding ?? "16px 32px"),
            textAlign: block.styles?.textAlign ?? "left",
          }}
        >
          {block.content}
        </div>
      );

    case "heading":
      return (
        <div
          style={{
            fontSize:
              block.level === 1 ? 28
              : block.level === 3 ? 18
              : block.level === 4 ? 16
              : block.level === 5 ? 14
              : block.level === 6 ? 12
              : 22,
            fontWeight: "bold",
            color: block.color ?? "#1A1A1A",
            fontFamily: block.fontFamily,
            padding: pad(block.styles?.padding ?? "16px 32px"),
            textAlign: block.styles?.textAlign ?? "left",
          }}
        >
          {block.content}
        </div>
      );

    case "link":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: block.styles?.textAlign ?? "left" }}>
          <span
            style={{
              color: block.color ?? "#B8401F",
              fontSize: block.fontSize ?? 14,
              textDecoration: block.underline !== false ? "underline" : "none",
              cursor: "pointer",
            }}
          >
            {block.text}
          </span>
          {block.href && block.href !== "#" && (
            <span
              style={{
                display: "inline-block",
                marginLeft: 8,
                padding: "1px 6px",
                fontSize: 10,
                color: "#6B7280",
                backgroundColor: "#F0F0EE",
                borderRadius: 3,
                verticalAlign: "middle",
                fontFamily: "monospace",
                lineHeight: "16px",
              }}
            >
              {block.href.length > 30 ? block.href.slice(0, 30) + "..." : block.href}
            </span>
          )}
        </div>
      );

    case "list": {
      const ListTag = block.listType === "ordered" ? "ol" : "ul";
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <ListTag
            style={{
              margin: 0,
              paddingLeft: block.listType === "ordered" ? 24 : 20,
              fontSize: block.fontSize ?? 14,
              color: block.color ?? "#4B4B4B",
              lineHeight: block.lineHeight ?? 1.8,
            }}
          >
            {block.items.map((item, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {item}
              </li>
            ))}
          </ListTag>
        </div>
      );
    }

    case "markdown":
      return (
        <div
          style={{
            padding: pad(block.styles?.padding ?? "12px 32px"),
          }}
        >
          <div
            style={{
              fontFamily: "'Geist Mono', ui-monospace, monospace",
              fontSize: 13,
              lineHeight: 1.6,
              color: "#4B4B4B",
              backgroundColor: "#FAFAF8",
              border: "1px solid #E5E5E3",
              borderRadius: 6,
              padding: "12px 16px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 8,
                paddingBottom: 8,
                borderBottom: "1px solid #F0F0EE",
                fontSize: 10,
                color: "#6B7280",
                fontFamily: "sans-serif",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 17l4-4-4-4M7 7h10M12 17h5" />
              </svg>
              Markdown
            </div>
            {block.content}
          </div>
        </div>
      );

    case "codeblock":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <div
            style={{
              backgroundColor: "#1E1E1E",
              borderRadius: 6,
              padding: "16px 20px",
              overflowX: "auto",
              position: "relative",
            }}
          >
            {block.language && (
              <span
                style={{
                  position: "absolute",
                  top: 8,
                  right: 12,
                  fontSize: 10,
                  color: "#6B7280",
                  fontFamily: "sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {block.language}
              </span>
            )}
            <pre
              style={{
                margin: 0,
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontSize: 13,
                lineHeight: 1.6,
                color: "#D4D4D4",
                whiteSpace: "pre",
                overflowX: "auto",
              }}
            >
              <code>{block.code}</code>
            </pre>
          </div>
        </div>
      );

    // ── Media Blocks ────────────────────────────────

    case "image": {
      // Support both px numbers and string values like "100%"
      const imgWidth = block.width != null
        ? typeof block.width === "number" ? block.width : block.width
        : "100%"; // Default: fill container
      const imgHeight = block.height != null
        ? typeof block.height === "number" ? block.height : block.height
        : "auto";
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: "center" }}>
          {block.src ? (
            <img
              src={block.src}
              alt={block.alt}
              style={{
                maxWidth: "100%",
                width: imgWidth,
                height: imgHeight,
                borderRadius: block.borderRadius,
                display: "block",
                margin: "0 auto",
              }}
            />
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 128,
                borderRadius: 6,
                border: "2px dashed #E5E5E3",
                backgroundColor: "rgba(240, 240, 238, 0.3)",
                fontSize: 13,
                color: "#6B7280",
              }}
            >
              {t("Click to add image")}
            </div>
          )}
        </div>
      );
    }

    case "button": {
      const px = block.paddingX ?? 28;
      const py = block.paddingY ?? 12;
      const isFullWidth = block.width === "full";
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: block.styles?.textAlign ?? "center" }}>
          <span
            style={{
              display: isFullWidth ? "block" : "inline-block",
              width: isFullWidth ? "100%" : undefined,
              padding: `${py}px ${px}px`,
              backgroundColor: block.backgroundColor ?? "#B8401F",
              color: block.color ?? "#FFFFFF",
              borderRadius: block.borderRadius ?? 6,
              fontSize: block.fontSize ?? 14,
              fontWeight: block.fontWeight ?? "600",
              textDecoration: "none",
              cursor: "pointer",
              textAlign: "center",
              boxSizing: "border-box",
              border: block.borderWidth
                ? `${block.borderWidth}px solid ${block.borderColor ?? "#B8401F"}`
                : "none",
            }}
          >
            {block.text}
          </span>
        </div>
      );
    }

    // ── Layout Blocks ───────────────────────────────

    case "divider":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <hr
            style={{
              border: "none",
              borderTop: `${block.thickness ?? 1}px solid ${block.color ?? "#E5E5E3"}`,
              margin: 0,
            }}
          />
        </div>
      );

    case "spacer":
      return (
        <div
          style={{ height: block.height ?? 24, position: "relative" }}
          className="group"
        >
          <div className="absolute inset-x-8 top-1/2 border-t border-dashed border-border-muted opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded bg-border-muted px-1.5 py-0.5 text-[10px] text-text-muted opacity-0 transition-opacity group-hover:opacity-100">
            {block.height}px
          </span>
        </div>
      );

    case "columns":
      return (
        <div style={{ display: "flex", padding: block.styles?.padding ?? "8px 32px", gap: block.gap ?? 16 }}>
          {block.columns.map((col, i) => (
            <div
              key={i}
              style={{
                width: col.width,
                minHeight: 60,
                border: "1px dashed #E5E5E3",
                borderRadius: 4,
                padding: 8,
              }}
            >
              {col.blocks.length === 0 ? (
                <span style={{ fontSize: 12, color: "#6B7280" }}>Column {i + 1}</span>
              ) : (
                col.blocks.map((childBlock) => (
                  <BlockRenderer key={childBlock.id} block={childBlock} />
                ))
              )}
            </div>
          ))}
        </div>
      );

    case "container":
      return (
        <div
          style={{
            padding: block.styles?.padding ?? "16px",
            backgroundColor: block.styles?.backgroundColor ?? "transparent",
            borderRadius: block.styles?.borderRadius,
            borderWidth: block.styles?.borderWidth,
            borderColor: block.styles?.borderColor,
            borderStyle: block.styles?.borderWidth ? (block.styles?.borderStyle ?? "solid") : undefined,
            margin: block.styles?.margin,
          }}
        >
          {block.blocks.length === 0 ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 60,
                border: "1px dashed #E5E5E3",
                borderRadius: 4,
                fontSize: 12,
                color: "#6B7280",
              }}
            >
              {t("Drop blocks here")}
            </div>
          ) : (
            block.blocks.map((childBlock) => (
              <BlockRenderer key={childBlock.id} block={childBlock} />
            ))
          )}
        </div>
      );

    // ── Compound Blocks ─────────────────────────────

    case "header": {
      const preset = block.preset ?? "logo-centered";
      const bg = block.backgroundColor ?? undefined;
      const bgStyle = bg ? { backgroundColor: bg } : { background: "linear-gradient(to bottom, #FEF2EE, #FFFFFF)" };
      const align = block.alignment ?? "center";
      const logo = block.logoSrc ? (
        <img src={block.logoSrc} alt={block.logoAlt ?? ""} style={{ height: 40 }} />
      ) : (
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: 8, backgroundColor: "#B8401F" }}>
          <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 5 9-5" /></svg>
        </div>
      );
      const navLinks = block.navLinks && block.navLinks.length > 0 ? (
        <nav style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          {block.navLinks.map((link, i) => (
            <span key={i} style={{ fontSize: 13, color: "#4B4B4B", cursor: "pointer" }}>{link.label}</span>
          ))}
        </nav>
      ) : null;

      if (preset === "logo-nav" || preset === "logo-cta") {
        // Horizontal: logo left, nav/CTA right
        return (
          <div style={{ padding: "16px 32px", ...bgStyle }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {logo}
                {block.title && <span style={{ fontSize: 18, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</span>}
              </div>
              {navLinks}
            </div>
            {block.subtitle && <div style={{ marginTop: 6, fontSize: 13, color: "#6B7280", textAlign: align }}>{block.subtitle}</div>}
          </div>
        );
      }
      if (preset === "banner") {
        // Full-width colored banner
        return (
          <div style={{ padding: "32px", textAlign: "center", backgroundColor: bg ?? "#B8401F" }}>
            {logo}
            {block.title && <div style={{ marginTop: 16, fontSize: 26, fontWeight: "bold", color: "#FFFFFF" }}>{block.title}</div>}
            {block.subtitle && <div style={{ marginTop: 8, fontSize: 15, color: "#FFFFFFCC" }}>{block.subtitle}</div>}
          </div>
        );
      }
      if (preset === "minimal-text") {
        // Text only, no logo
        return (
          <div style={{ padding: "20px 32px", textAlign: align, ...bgStyle }}>
            {block.title && <div style={{ fontSize: 20, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</div>}
            {block.subtitle && <div style={{ marginTop: 4, fontSize: 13, color: "#6B7280" }}>{block.subtitle}</div>}
          </div>
        );
      }
      if (preset === "two-row") {
        // Logo on top row, nav on second row
        return (
          <div style={{ padding: "20px 32px", textAlign: "center", ...bgStyle }}>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
              {logo}
              {block.title && <span style={{ fontSize: 20, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</span>}
            </div>
            {block.subtitle && <div style={{ marginTop: 6, fontSize: 13, color: "#6B7280" }}>{block.subtitle}</div>}
            {navLinks && <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #F0F0EE", display: "flex", justifyContent: "center" }}>{navLinks}</div>}
          </div>
        );
      }
      if (preset === "logo-social") {
        return (
          <div style={{ padding: "16px 32px", ...bgStyle }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{logo}{block.title && <span style={{ fontSize: 18, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</span>}</div>
              {navLinks}
            </div>
          </div>
        );
      }
      if (preset === "full-banner") {
        return (
          <div style={{ padding: 0, ...bgStyle, backgroundImage: block.logoSrc ? `url(${block.logoSrc})` : undefined, backgroundSize: "cover", backgroundPosition: "center", minHeight: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {block.title && <div style={{ fontSize: 28, fontWeight: "bold", color: "#FFFFFF", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>{block.title}</div>}
          </div>
        );
      }
      if (preset === "gradient-hero") {
        return (
          <div style={{ padding: "40px 32px", textAlign: "center", background: `linear-gradient(135deg, ${block.backgroundColor ?? "#B8401F"}, #6366F1)` }}>
            {logo}
            {block.title && <div style={{ marginTop: 16, fontSize: 26, fontWeight: "bold", color: "#FFFFFF" }}>{block.title}</div>}
            {block.subtitle && <div style={{ marginTop: 8, fontSize: 15, color: "#FFFFFFCC" }}>{block.subtitle}</div>}
          </div>
        );
      }
      if (preset === "left-aligned") {
        return (
          <div style={{ padding: "20px 32px", ...bgStyle }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{logo}{block.title && <span style={{ fontSize: 18, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</span>}</div>
            {block.subtitle && <div style={{ marginTop: 4, fontSize: 13, color: "#6B7280" }}>{block.subtitle}</div>}
          </div>
        );
      }
      if (preset === "dark") {
        return (
          <div style={{ padding: "20px 32px", backgroundColor: "#1A1A1A" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>{logo}{block.title && <span style={{ fontSize: 18, fontWeight: "bold", color: "#FFFFFF" }}>{block.title}</span>}</div>
              {block.navLinks && block.navLinks.length > 0 && (
                <nav style={{ display: "flex", gap: 20 }}>{block.navLinks.map((l, i) => <span key={i} style={{ fontSize: 13, color: "#9CA3AF", cursor: "pointer" }}>{l.label}</span>)}</nav>
              )}
            </div>
          </div>
        );
      }
      if (preset === "split") {
        return (
          <div style={{ padding: "20px 32px", ...bgStyle }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
              {logo}
              <div style={{ width: 1, height: 28, backgroundColor: "#E5E5E3" }} />
              {block.title && <span style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A" }}>{block.title}</span>}
            </div>
            {block.subtitle && <div style={{ marginTop: 6, fontSize: 13, color: "#6B7280", textAlign: "center" }}>{block.subtitle}</div>}
          </div>
        );
      }
      // Default: logo-centered
      return (
        <div style={{ padding: "24px 32px", textAlign: "center", ...bgStyle }}>
          {logo}
          {block.title && <div style={{ marginTop: 12, fontSize: 22, fontWeight: "bold", color: "#1A1A1A" }}>{block.title}</div>}
          {block.subtitle && <div style={{ marginTop: 8, fontSize: 14, color: "#6B7280" }}>{block.subtitle}</div>}
          {navLinks && <div style={{ marginTop: 16 }}>{navLinks}</div>}
        </div>
      );
    }

    case "footer": {
      const fPreset = block.preset ?? "minimal";
      const companyEl = block.companyName ? <div style={{ fontWeight: 600, color: "#4B4B4B", marginBottom: 4, fontSize: 13 }}>{block.companyName}</div> : null;
      const addressEl = block.address ? <div style={{ marginBottom: 8, lineHeight: 1.5 }}>{block.address}</div> : null;
      const textEl = block.text ? <div style={{ marginBottom: 8, lineHeight: 1.5 }}>{block.text}</div> : null;
      const linksEl = block.links && block.links.length > 0 ? (
        <div style={{ marginBottom: 10, display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          {block.links.map((link, i) => <span key={i} style={{ color: "#B8401F", cursor: "pointer", fontSize: 12 }}>{link.label}</span>)}
        </div>
      ) : null;
      const socialEl = block.socialLinks && block.socialLinks.length > 0 ? (
        <div style={{ marginBottom: 10, display: "flex", justifyContent: "center", gap: 12 }}>
          {block.socialLinks.map((link, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", backgroundColor: "#E5E5E3", cursor: "pointer" }}>
              <SocialIcon platform={link.platform} size={14} color="#4B4B4B" />
            </span>
          ))}
        </div>
      ) : null;
      const unsubEl = block.unsubscribeUrl ? <div style={{ marginBottom: 4 }}><span style={{ color: "#B8401F", cursor: "pointer" }}>Unsubscribe</span></div> : null;
      const copyrightEl = block.copyright ? <div style={{ marginTop: 4, fontSize: 11, color: "#6B7280" }}>&copy; {new Date().getFullYear()} {block.copyright}</div> : null;

      if (fPreset === "links-row") {
        return (
          <div style={{ padding: "20px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            {linksEl}
            {unsubEl}
            {companyEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "social-links") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            {socialEl}
            {linksEl}
            {unsubEl}
            {companyEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "full-contact") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            {companyEl}{addressEl}{textEl}
            {socialEl}{linksEl}
            {unsubEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "two-column") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280" }}>
            <div style={{ display: "flex", gap: 32 }}>
              <div style={{ flex: 1 }}>
                {companyEl}{addressEl}{textEl}
              </div>
              <div style={{ flex: 1, textAlign: "right" }}>
                {linksEl}{socialEl}
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: 12, paddingTop: 12, borderTop: "1px solid #F0F0EE" }}>
              {unsubEl}{copyrightEl}
            </div>
          </div>
        );
      }
      if (fPreset === "newsletter") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            {textEl}
            {socialEl}{linksEl}
            {unsubEl}
            {companyEl}{addressEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "dark") {
        return (
          <div style={{ padding: "24px 32px", backgroundColor: "#1A1A1A", fontSize: 12, color: "#9CA3AF", textAlign: "center" }}>
            {block.companyName && <div style={{ fontWeight: 600, color: "#FFFFFF", marginBottom: 8, fontSize: 13 }}>{block.companyName}</div>}
            {addressEl}{socialEl}
            {block.links && block.links.length > 0 && (
              <div style={{ marginBottom: 10, display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
                {block.links.map((link, i) => <span key={i} style={{ color: "#B8401F", cursor: "pointer", fontSize: 12 }}>{link.label}</span>)}
              </div>
            )}
            {unsubEl}{block.copyright && <div style={{ marginTop: 4, fontSize: 11, color: "#6B7280" }}>&copy; {new Date().getFullYear()} {block.copyright}</div>}
          </div>
        );
      }
      if (fPreset === "centered-logo") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: 8, backgroundColor: "#B8401F", marginBottom: 12 }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 5 9-5" /></svg>
            </div>
            {companyEl}{linksEl}{unsubEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "app-badges") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280", textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ display: "inline-block", padding: "8px 16px", backgroundColor: "#000000", color: "#FFFFFF", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>App Store</span>
              <span style={{ display: "inline-block", padding: "8px 16px", backgroundColor: "#000000", color: "#FFFFFF", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>Google Play</span>
            </div>
            {socialEl}{companyEl}{unsubEl}{copyrightEl}
          </div>
        );
      }
      if (fPreset === "three-column") {
        return (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280" }}>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: "#4B4B4B", marginBottom: 8, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>Company</div>
                {companyEl}{addressEl}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: "#4B4B4B", marginBottom: 8, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>Links</div>
                {linksEl}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: "#4B4B4B", marginBottom: 8, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>Follow us</div>
                {socialEl}
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: 16, paddingTop: 16, borderTop: "1px solid #F0F0EE" }}>{unsubEl}{copyrightEl}</div>
          </div>
        );
      }
      // Default: minimal
      return (
        <div style={{ padding: "24px 32px", textAlign: "center", borderTop: "1px solid #F0F0EE", fontSize: 12, color: "#6B7280" }}>
          {companyEl}{unsubEl}{copyrightEl}
        </div>
      );
    }

    case "social": {
      const iconSize = block.iconSize ?? 32;
      const iconStyle = block.iconStyle ?? "circle";
      const iconColor = block.iconColor ?? "#B8401F";
      const spacing = block.spacing ?? 12;

      const getContainerStyle = (): React.CSSProperties => {
        const base: React.CSSProperties = {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: iconSize,
          height: iconSize,
          cursor: "pointer",
        };
        if (iconStyle === "circle") {
          return { ...base, borderRadius: "50%", backgroundColor: iconColor };
        }
        if (iconStyle === "square") {
          return { ...base, borderRadius: iconSize * 0.15, backgroundColor: iconColor };
        }
        // plain
        return base;
      };

      const svgColor = iconStyle === "plain" ? iconColor : "#FFFFFF";
      const svgSize = Math.round(iconSize * 0.55);

      return (
        <div style={{ padding: block.styles?.padding ?? "16px 32px", textAlign: block.styles?.textAlign ?? "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: spacing, flexWrap: "wrap" }}>
            {block.links.map((link) => (
              <span key={link.platform} style={getContainerStyle()}>
                <SocialIcon platform={link.platform} size={svgSize} color={svgColor} />
              </span>
            ))}
          </div>
        </div>
      );
    }

    // ── Meta Blocks ─────────────────────────────────

    case "preview":
      return (
        <div style={{ padding: "8px 32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              backgroundColor: "#FEF2EE",
              border: "1px dashed #B8401F",
              borderRadius: 6,
              fontSize: 12,
              color: "#6B7280",
            }}
          >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#B8401F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span style={{ fontWeight: 500, color: "#B8401F", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>
              {t("Preview")}
            </span>
            <span style={{ flex: 1, color: "#6B7280", fontStyle: "italic" }}>
              {block.text || t("No preview text set")}
            </span>
          </div>
        </div>
      );

    // ── New Blocks ─────────────────────────────────

    case "table": {
      const hdBg = block.headerBg ?? "#1A1A1A";
      const hdColor = block.headerColor ?? "#FFFFFF";
      const bColor = block.borderColor ?? "#E5E5E3";
      const fs = block.fontSize ?? 13;
      const colWidths = block.columnWidths ?? [];
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: fs }}>
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} style={{ backgroundColor: hdBg, color: hdColor, padding: "8px 12px", textAlign: "left", fontWeight: 600, border: `1px solid ${bColor}`, width: colWidths[i] ?? undefined }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} style={{ backgroundColor: block.striped && ri % 2 === 1 ? "#FAFAF8" : undefined }}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{ padding: "8px 12px", border: `1px solid ${bColor}`, color: "#4B4B4B", width: colWidths[ci] ?? undefined }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "quote":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "16px 32px") }}>
          <div style={{ borderLeft: `4px solid ${block.accentColor ?? "#B8401F"}`, paddingLeft: 20, margin: 0 }}>
            <p style={{ fontSize: block.fontSize ?? 16, lineHeight: 1.6, color: "#4B4B4B", fontStyle: "italic", margin: 0 }}>
              &ldquo;{block.content}&rdquo;
            </p>
            {(block.author || block.role) && (
              <p style={{ fontSize: 13, color: "#6B7280", marginTop: 12, margin: "12px 0 0" }}>
                {block.author && <strong style={{ color: "#1A1A1A" }}>{block.author}</strong>}
                {block.author && block.role && <span> — </span>}
                {block.role && <span>{block.role}</span>}
              </p>
            )}
          </div>
        </div>
      );

    case "video":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: "center" }}>
          {block.thumbnailUrl ? (
            <div style={{ position: "relative", display: "inline-block", borderRadius: block.borderRadius ?? 8, overflow: "hidden" }}>
              <img src={block.thumbnailUrl} alt={block.alt ?? "Video"} style={{ maxWidth: "100%", width: block.width ?? 600, display: "block" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.3)" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={24} height={24} viewBox="0 0 24 24" fill="#1A1A1A"><polygon points="10 8 16 12 10 16 10 8" /></svg>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, borderRadius: block.borderRadius ?? 8, border: "2px dashed #E5E5E3", backgroundColor: "rgba(240,240,238,0.3)", fontSize: 13, color: "#6B7280", gap: 8 }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>
              {t("Add video thumbnail")}
            </div>
          )}
        </div>
      );

    case "card":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <div style={{ border: "1px solid #E5E5E3", borderRadius: block.borderRadius ?? 8, overflow: "hidden", backgroundColor: "#FFFFFF" }}>
            {block.imageSrc ? (
              <img src={block.imageSrc} alt={block.title} style={{ width: "100%", height: block.imageHeight ?? 180, objectFit: "cover", display: "block" }} />
            ) : (
              <div style={{ height: block.imageHeight ?? 180, backgroundColor: "#F0F0EE", display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280", fontSize: 13 }}>{t("Card image")}</div>
            )}
            <div style={{ padding: "16px 20px" }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A", margin: "0 0 6px" }}>{block.title}</p>
              {block.description && <p style={{ fontSize: 14, color: "#4B4B4B", lineHeight: 1.5, margin: "0 0 16px" }}>{block.description}</p>}
              {block.buttonText && (
                <span style={{ display: "inline-block", padding: "10px 20px", backgroundColor: block.buttonColor ?? "#B8401F", color: "#FFFFFF", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                  {block.buttonText}
                </span>
              )}
            </div>
          </div>
        </div>
      );

    case "hero":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "0") }}>
          <div style={{
            position: "relative",
            height: block.height ?? 300,
            backgroundColor: block.overlayColor ?? "#1A1A1A",
            backgroundImage: block.imageSrc ? `url(${block.imageSrc})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "32px",
          }}>
            {block.imageSrc && <div style={{ position: "absolute", inset: 0, backgroundColor: `${block.overlayColor ?? "#000000"}99` }} />}
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: block.textColor ?? "#FFFFFF", margin: "0 0 8px" }}>{block.title}</h2>
              {block.subtitle && <p style={{ fontSize: 16, color: `${block.textColor ?? "#FFFFFF"}CC`, margin: "0 0 20px" }}>{block.subtitle}</p>}
              {block.buttonText && (
                <span style={{ display: "inline-block", padding: "12px 28px", backgroundColor: block.buttonColor ?? "#B8401F", color: "#FFFFFF", borderRadius: 6, fontSize: 14, fontWeight: 600 }}>
                  {block.buttonText}
                </span>
              )}
            </div>
          </div>
        </div>
      );

    case "signature":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "16px 32px") }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            {block.photoUrl && (
              <img src={block.photoUrl} alt={block.name} style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }} />
            )}
            <div>
              <p style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>{block.name}</p>
              {block.role && <p style={{ fontSize: 13, color: "#6B7280", margin: "2px 0 0" }}>{block.role}{block.company ? `, ${block.company}` : ""}</p>}
              <div style={{ marginTop: 8, fontSize: 12, color: "#4B4B4B", lineHeight: 1.8 }}>
                {block.email && <div>{block.email}</div>}
                {block.phone && <div>{block.phone}</div>}
                {block.websiteUrl && <div style={{ color: "#B8401F" }}>{block.websiteUrl}</div>}
              </div>
            </div>
          </div>
        </div>
      );

    case "menu":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "12px 32px"), textAlign: block.styles?.textAlign ?? "center" }}>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 4 }}>
            {block.items.map((item, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                {i > 0 && <span style={{ color: "#D1D5DB", fontSize: block.fontSize ?? 13 }}>{block.separator ?? "·"}</span>}
                <span style={{ color: block.color ?? "#4B4B4B", fontSize: block.fontSize ?? 13, cursor: "pointer" }}>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      );

    case "countdown": {
      const target = new Date(block.targetDate);
      const now = new Date();
      const diff = Math.max(0, target.getTime() - now.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const bg = block.backgroundColor ?? "#1A1A1A";
      const tc = block.textColor ?? "#FFFFFF";
      const unit = { display: "inline-flex" as const, flexDirection: "column" as const, alignItems: "center" as const, minWidth: 56, padding: "12px 8px", backgroundColor: `${tc}15`, borderRadius: 8 };
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "16px 32px") }}>
          <div style={{ backgroundColor: bg, borderRadius: 10, padding: "24px 20px", textAlign: "center" }}>
            {block.label && <div style={{ fontSize: 13, color: `${tc}AA`, marginBottom: 16, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{block.label}</div>}
            <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
              <div style={unit}><span style={{ fontSize: 28, fontWeight: 700, color: tc }}>{days}</span><span style={{ fontSize: 10, color: `${tc}99`, marginTop: 4 }}>DAYS</span></div>
              <div style={unit}><span style={{ fontSize: 28, fontWeight: 700, color: tc }}>{hours}</span><span style={{ fontSize: 10, color: `${tc}99`, marginTop: 4 }}>HOURS</span></div>
              <div style={unit}><span style={{ fontSize: 28, fontWeight: 700, color: tc }}>{mins}</span><span style={{ fontSize: 10, color: `${tc}99`, marginTop: 4 }}>MINS</span></div>
            </div>
          </div>
        </div>
      );
    }

    case "rating": {
      const max = block.maxStars ?? 5;
      const sz = block.size ?? 24;
      const color = block.starColor ?? "#F59E0B";
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "12px 32px"), textAlign: block.styles?.textAlign ?? "center" }}>
          {block.label && <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 6 }}>{block.label}</div>}
          <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
            {Array.from({ length: max }, (_, i) => (
              <svg key={i} width={sz} height={sz} viewBox="0 0 24 24" fill={i < block.value ? color : "#E5E5E3"} stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
        </div>
      );
    }

    case "progress": {
      const pct = Math.min(100, Math.max(0, block.value));
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "12px 32px") }}>
          {(block.label || block.showPercent) && (
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              {block.label && <span style={{ fontSize: 12, color: "#4B4B4B", fontWeight: 500 }}>{block.label}</span>}
              {block.showPercent && <span style={{ fontSize: 12, color: "#6B7280" }}>{pct}%</span>}
            </div>
          )}
          <div style={{ width: "100%", height: block.height ?? 8, backgroundColor: block.backgroundColor ?? "#E5E5E3", borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${pct}%`, height: "100%", backgroundColor: block.barColor ?? "#B8401F", borderRadius: 999, transition: "width 0.3s" }} />
          </div>
        </div>
      );
    }

    case "badge":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: block.styles?.textAlign ?? "left" }}>
          <span style={{
            display: "inline-block",
            padding: "4px 10px",
            backgroundColor: block.backgroundColor ?? "#B8401F",
            color: block.textColor ?? "#FFFFFF",
            fontSize: block.fontSize ?? 11,
            fontWeight: 700,
            borderRadius: block.borderRadius ?? 4,
            letterSpacing: 0.5,
            textTransform: "uppercase",
          }}>
            {block.text}
          </span>
        </div>
      );

    case "accordion":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          {block.items.map((item, i) => (
            <div key={i} style={{ borderBottom: `1px solid ${block.accentColor ?? "#B8401F"}22`, marginBottom: 1 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", cursor: "pointer" }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{item.title}</span>
                <span style={{ fontSize: 18, color: block.accentColor ?? "#B8401F", fontWeight: 300 }}>+</span>
              </div>
              <div style={{ fontSize: 13, color: "#4B4B4B", lineHeight: 1.6, paddingBottom: 12 }}>
                {item.content}
              </div>
            </div>
          ))}
        </div>
      );

    case "map":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px"), textAlign: "center" }}>
          <div style={{
            width: block.width ?? 600,
            height: block.height ?? 200,
            maxWidth: "100%",
            borderRadius: block.borderRadius ?? 8,
            overflow: "hidden",
            backgroundColor: "#E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto",
            border: "1px solid #E5E5E3",
          }}>
            <div style={{ textAlign: "center", color: "#6B7280" }}>
              <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={1.5} style={{ margin: "0 auto 8px" }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <div style={{ fontSize: 12, fontWeight: 500 }}>{block.address}</div>
              <div style={{ fontSize: 10, marginTop: 4, color: "#9CA3AF" }}>{t("Static map · Click to open")}</div>
            </div>
          </div>
        </div>
      );

    case "rawhtml":
      return (
        <div style={{ padding: pad(block.styles?.padding ?? "8px 32px") }}>
          <div style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 1.6, color: "#4B4B4B", backgroundColor: "#FAFAF8", border: "1px solid #E5E5E3", borderRadius: 6, padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, paddingBottom: 8, borderBottom: "1px solid #F0F0EE", fontSize: 10, color: "#6B7280", fontFamily: "sans-serif", textTransform: "uppercase", letterSpacing: 0.5 }}>
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth={2}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              {t("Raw HTML")}
            </div>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{block.html}</pre>
          </div>
        </div>
      );

    default:
      return (
        <div style={{ padding: "16px 32px", fontSize: 13, color: "#6B7280" }}>
          {t("Unknown block type")}
        </div>
      );
  }
}
