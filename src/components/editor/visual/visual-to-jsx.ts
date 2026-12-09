import { EmailBlock, EmailDocument } from "./types";

export function documentToJsx(doc: EmailDocument): string {
  const previewJsx = doc.settings.previewText
    ? `\n      <Preview>${t(doc.settings.previewText)}</Preview>`
    : "";

  const blocksJsx = doc.blocks.map((b) => blockToJsx(b)).join("\n");

  return `import { Html, Head, Body, Container, Section, Text, Heading, Button, Img, Hr, Link, Preview, Row, Column, CodeBlock, Markdown } from '@react-email/components';

export default function EmailTemplate() {
  return (
    <Html>
      <Head />${previewJsx}
      <Body style={{ backgroundColor: '${e(doc.settings.backgroundColor)}', fontFamily: '${e(doc.settings.fontFamily)}' }}>
        <Container style={{ maxWidth: ${doc.settings.width}, margin: '0 auto', padding: '40px 20px' }}>
${blocksJsx}
        </Container>
      </Body>
    </Html>
  );
}
`;
}

// User text goes into generated source code. Each context has its own
// escaping, so the text renders exactly as typed and can never change the
// structure of the template.

/** JSX text between tags */
function t(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\{/g, "&#123;")
    .replace(/\}/g, "&#125;");
}

/** JSX attribute value in double quotes */
function a(value: unknown): string {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

/** Inside a single-quoted JS string */
function e(value: unknown): string {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/** Inside a template literal */
function tl(value: unknown): string {
  return String(value ?? "").replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

const COLUMN_WIDTH = /^\d{1,4}(\.\d{1,2})?(px|%)$/;

/** Fixed widths only; "auto" (or anything else) lets the column fill the rest. */
function columnWidthStyle(width: string): string {
  return COLUMN_WIDTH.test(width) ? ` style={{ width: '${e(width)}' }}` : "";
}

function blockToJsx(block: EmailBlock, indent = 10): string {
  const pad = " ".repeat(indent);
  const style = (s: Record<string, unknown>) => {
    const entries = Object.entries(s).filter(([, v]) => v !== undefined);
    if (entries.length === 0) return "";
    const props = entries
      .map(([k, v]) => `${k}: ${typeof v === "string" ? `'${e(v)}'` : v}`)
      .join(", ");
    return ` style={{ ${props} }}`;
  };

  switch (block.type) {
    case "text":
      return `${pad}<Text${style({
        fontSize: block.fontSize,
        color: block.color,
        fontWeight: block.fontWeight !== "normal" ? block.fontWeight : undefined,
        fontFamily: block.fontFamily,
        lineHeight: block.lineHeight,
        letterSpacing: block.letterSpacing,
        textDecoration: block.textDecoration !== "none" ? block.textDecoration : undefined,
        padding: block.styles?.padding,
        textAlign: block.styles?.textAlign !== "left" ? block.styles?.textAlign : undefined,
      })}>\n${pad}  ${t(block.content)}\n${pad}</Text>`;

    case "heading": {
      const level = block.level ?? 2;
      const sizes: Record<number, number> = { 1: 32, 2: 24, 3: 20, 4: 18, 5: 16, 6: 14 };
      return `${pad}<Heading as="h${level}"${style({
        fontSize: sizes[level] ?? 24,
        color: block.color,
        fontFamily: block.fontFamily,
        textAlign: block.styles?.textAlign,
      })}>\n${pad}  ${t(block.content)}\n${pad}</Heading>`;
    }

    case "link":
      return `${pad}<Link href="${a(block.href)}"${style({
        color: block.color ?? "#B8401F",
        fontSize: block.fontSize,
        textDecoration: block.underline !== false ? "underline" : "none",
      })}>${t(block.text)}</Link>`;

    case "list":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "0 32px" })}>\n${pad}  <${block.listType === "ordered" ? "ol" : "ul"} style={{ paddingLeft: 20, color: '${e(block.color ?? "#4B4B4B")}', fontSize: ${block.fontSize ?? 14} }}>\n${
        block.items.map((item) => `${pad}    <li style={{ marginBottom: 4 }}>${t(item)}</li>`).join("\n")
      }\n${pad}  </${block.listType === "ordered" ? "ol" : "ul"}>\n${pad}</Section>`;

    case "markdown":
      return `${pad}<Markdown>${t(block.content)}</Markdown>`;

    case "codeblock":
      return `${pad}<CodeBlock code={\`${tl(block.code)}\`}${block.language ? ` language="${a(block.language)}"` : ""} />`;

    case "image":
      return `${pad}<Img src="${a(block.src)}" alt="${a(block.alt)}"${
        block.width ? ` width={${block.width}}` : ""
      }${block.height ? ` height={${block.height}}` : ""}${style({
        padding: block.styles?.padding,
        borderRadius: block.borderRadius,
      })} />`;

    case "button": {
      const px = block.paddingX ?? 28;
      const py = block.paddingY ?? 12;
      return `${pad}<Button href="${a(block.href)}"${style({
        backgroundColor: block.backgroundColor,
        color: block.color,
        padding: `${py}px ${px}px`,
        borderRadius: block.borderRadius,
        fontSize: block.fontSize,
        fontWeight: block.fontWeight ?? 600,
        textDecoration: "none",
        display: block.width === "full" ? "block" : undefined,
        width: block.width === "full" ? "100%" : undefined,
        textAlign: "center",
      })}>\n${pad}  ${t(block.text)}\n${pad}</Button>`;
    }

    case "divider":
      return `${pad}<Hr${style({
        borderColor: block.color,
        borderWidth: block.thickness,
      })} />`;

    case "spacer":
      return `${pad}<Section style={{ height: ${block.height} }} />`;

    case "container":
      return `${pad}<Section${style({
        padding: block.styles?.padding,
        backgroundColor: block.styles?.backgroundColor,
        borderRadius: block.styles?.borderRadius,
      })}>\n${block.blocks.map((b) => blockToJsx(b, indent + 2)).join("\n")}\n${pad}</Section>`;

    case "header": {
      const align = block.alignment ?? "center";
      return `${pad}<Section style={{ padding: '24px 32px', textAlign: '${e(align)}'${block.backgroundColor ? `, backgroundColor: '${e(block.backgroundColor)}'` : ""} }}>\n${
        block.logoSrc
          ? `${pad}  <Img src="${a(block.logoSrc)}" alt="${a(block.logoAlt ?? "")}" height={40} />\n`
          : ""
      }${
        block.title
          ? `${pad}  <Heading style={{ fontSize: 22, color: '#1A1A1A', margin: '8px 0' }}>${t(block.title)}</Heading>\n`
          : ""
      }${
        block.subtitle
          ? `${pad}  <Text style={{ fontSize: 14, color: '#6B7280', margin: 0 }}>${t(block.subtitle)}</Text>\n`
          : ""
      }${
        block.navLinks?.length
          ? `${pad}  <Section style={{ marginTop: 12 }}>\n${block.navLinks.map((l) => `${pad}    <Link href="${a(l.url)}" style={{ margin: '0 8px', color: '#4B4B4B', fontSize: 14 }}>${t(l.label)}</Link>`).join("\n")}\n${pad}  </Section>\n`
          : ""
      }${pad}</Section>`;
    }

    case "footer": {
      const parts: string[] = [];
      if (block.companyName) {
        parts.push(`${pad}  <Text style={{ fontSize: 12, color: '#6B7280', margin: '0 0 4px' }}>${t(block.companyName)}${block.address ? ` — ${t(block.address)}` : ""}</Text>`);
      }
      if (block.text) {
        parts.push(`${pad}  <Text style={{ fontSize: 12, color: '#6B7280', margin: '0 0 4px' }}>${t(block.text)}</Text>`);
      }
      if (block.links?.length) {
        parts.push(`${pad}  <Section style={{ margin: '8px 0' }}>\n${block.links.map((l) => `${pad}    <Link href="${a(l.url)}" style={{ margin: '0 6px', color: '#6B7280', fontSize: 12 }}>${t(l.label)}</Link>`).join("\n")}\n${pad}  </Section>`);
      }
      if (block.unsubscribeUrl) {
        parts.push(`${pad}  <Link href="${a(block.unsubscribeUrl)}" style={{ fontSize: 12, color: '#B8401F' }}>Unsubscribe</Link>`);
      }
      if (block.copyright) {
        parts.push(`${pad}  <Text style={{ fontSize: 11, color: '#999', margin: '8px 0 0' }}>${t(block.copyright)}</Text>`);
      }
      return `${pad}<Section style={{ padding: '20px 32px', textAlign: 'center', borderTop: '1px solid #F0F0EE' }}>\n${parts.join("\n")}\n${pad}</Section>`;
    }

    case "social":
      return `${pad}<Section style={{ padding: '16px 32px', textAlign: 'center' }}>\n${block.links
        .map(
          (l) =>
            `${pad}  <Link href="${a(l.url)}" style={{ margin: '0 ${e((block.spacing ?? 8) / 2)}px', color: '${e(block.iconColor ?? "#6B7280")}', fontSize: 14, textDecoration: 'none' }}>${t(l.platform)}</Link>`
        )
        .join("\n")}\n${pad}</Section>`;

    case "columns":
      return `${pad}<Row>\n${block.columns
        .map(
          (col) =>
            `${pad}  <Column${columnWidthStyle(col.width)}>\n${col.blocks
              .map((b) => blockToJsx(b, indent + 4))
              .join("\n")}\n${pad}  </Column>`
        )
        .join("\n")}\n${pad}</Row>`;

    case "preview":
      return `${pad}<Preview>${t(block.text)}</Preview>`;

    case "table": {
      const hdStyle = style({ backgroundColor: block.headerBg ?? "#1A1A1A", color: block.headerColor ?? "#FFFFFF", padding: "8px 12px", textAlign: "left", fontWeight: 600, border: `1px solid ${block.borderColor ?? "#E5E5E3"}` });
      const tdStyle = style({ padding: "8px 12px", border: `1px solid ${block.borderColor ?? "#E5E5E3"}`, color: "#4B4B4B" });
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px" })}>\n${pad}  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: ${block.fontSize ?? 13} }}>\n${pad}    <thead>\n${pad}      <tr>\n${
        block.headers.map((h, i) => `${pad}        <th${hdStyle}${block.columnWidths?.[i] ? ` width="${a(block.columnWidths[i])}"` : ""}>${t(h)}</th>`).join("\n")
      }\n${pad}      </tr>\n${pad}    </thead>\n${pad}    <tbody>\n${
        block.rows.map((row, ri) => `${pad}      <tr${block.striped && ri % 2 === 1 ? " style={{ backgroundColor: '#FAFAF8' }}" : ""}>\n${
          row.map((cell) => `${pad}        <td${tdStyle}>${t(cell)}</td>`).join("\n")
        }\n${pad}      </tr>`).join("\n")
      }\n${pad}    </tbody>\n${pad}  </table>\n${pad}</Section>`;
    }

    case "quote":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "16px 32px" })}>\n${pad}  <div style={{ borderLeft: '4px solid ${e(block.accentColor ?? "#B8401F")}', paddingLeft: 20 }}>\n${pad}    <Text style={{ fontSize: ${block.fontSize ?? 16}, lineHeight: 1.6, color: '#4B4B4B', fontStyle: 'italic' }}>\n${pad}      &ldquo;${t(block.content)}&rdquo;\n${pad}    </Text>\n${
        block.author ? `${pad}    <Text style={{ fontSize: 13, color: '#6B7280', marginTop: 8 }}><strong>${t(block.author)}</strong>${block.role ? ` — ${t(block.role)}` : ""}</Text>\n` : ""
      }${pad}  </div>\n${pad}</Section>`;

    case "video":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px", textAlign: "center" })}>\n${pad}  <Link href="${a(block.videoUrl)}">\n${pad}    <Img src="${a(block.thumbnailUrl)}" alt="${a(block.alt ?? "Video")}" width={${block.width ?? 600}}${style({ borderRadius: block.borderRadius ?? 8, display: "block", margin: "0 auto" })} />\n${pad}  </Link>\n${pad}</Section>`;

    case "card":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px" })}>\n${pad}  <div style={{ border: '1px solid #E5E5E3', borderRadius: ${block.borderRadius ?? 8}, overflow: 'hidden' }}>\n${
        block.imageSrc ? `${pad}    <Img src="${a(block.imageSrc)}" alt="${a(block.title)}" width={600} height={${block.imageHeight ?? 180}} style={{ objectFit: 'cover', display: 'block', width: '100%' }} />\n` : ""
      }${pad}    <div style={{ padding: '16px 20px' }}>\n${pad}      <Text style={{ fontSize: 16, fontWeight: 700, color: '#1A1A1A', margin: '0 0 6px' }}>${t(block.title)}</Text>\n${
        block.description ? `${pad}      <Text style={{ fontSize: 14, color: '#4B4B4B', lineHeight: 1.5, margin: '0 0 16px' }}>${t(block.description)}</Text>\n` : ""
      }${
        block.buttonText ? `${pad}      <Button href="${a(block.buttonUrl ?? "#")}"${style({ backgroundColor: block.buttonColor ?? "#B8401F", color: "#FFFFFF", borderRadius: 6, fontSize: 13, fontWeight: 600, padding: "10px 20px" })}>${t(block.buttonText)}</Button>\n` : ""
      }${pad}    </div>\n${pad}  </div>\n${pad}</Section>`;

    case "hero":
      return `${pad}<Section${style({ padding: "0", backgroundImage: block.imageSrc ? `url(${block.imageSrc})` : undefined, backgroundSize: "cover", backgroundPosition: "center", backgroundColor: block.overlayColor ?? "#1A1A1A", textAlign: "center", height: block.height ?? 300 })}>\n${pad}  <div style={{ padding: 32 }}>\n${pad}    <Heading${style({ fontSize: 28, fontWeight: 700, color: block.textColor ?? "#FFFFFF", margin: "0 0 8px" })}>${t(block.title)}</Heading>\n${
        block.subtitle ? `${pad}    <Text${style({ fontSize: 16, color: (block.textColor ?? "#FFFFFF") + "CC", margin: "0 0 20px" })}>${t(block.subtitle)}</Text>\n` : ""
      }${
        block.buttonText ? `${pad}    <Button href="${a(block.buttonUrl ?? "#")}"${style({ backgroundColor: block.buttonColor ?? "#B8401F", color: "#FFFFFF", borderRadius: 6, fontSize: 14, fontWeight: 600, padding: "12px 28px" })}>${t(block.buttonText)}</Button>\n` : ""
      }${pad}  </div>\n${pad}</Section>`;

    case "signature":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "16px 32px" })}>\n${pad}  <Row>\n${
        block.photoUrl ? `${pad}    <Column style={{ width: 72 }}>\n${pad}      <Img src="${a(block.photoUrl)}" alt="${a(block.name)}" width={56} height={56} style={{ borderRadius: '50%' }} />\n${pad}    </Column>\n` : ""
      }${pad}    <Column>\n${pad}      <Text style={{ fontSize: 15, fontWeight: 700, color: '#1A1A1A', margin: 0 }}>${t(block.name)}</Text>\n${
        block.role ? `${pad}      <Text style={{ fontSize: 13, color: '#6B7280', margin: '2px 0 0' }}>${t(block.role)}${block.company ? `, ${t(block.company)}` : ""}</Text>\n` : ""
      }${
        block.email ? `${pad}      <Text style={{ fontSize: 12, color: '#4B4B4B', margin: '8px 0 0' }}>${t(block.email)}</Text>\n` : ""
      }${
        block.phone ? `${pad}      <Text style={{ fontSize: 12, color: '#4B4B4B', margin: 0 }}>${t(block.phone)}</Text>\n` : ""
      }${pad}    </Column>\n${pad}  </Row>\n${pad}</Section>`;

    case "menu":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "12px 32px", textAlign: block.styles?.textAlign ?? "center" })}>\n${
        block.items.map((item, i) =>
          `${pad}  ${i > 0 ? `<span style={{ color: '#D1D5DB', fontSize: ${block.fontSize ?? 13} }}>${t(block.separator ?? "·")}</span> ` : ""}<Link href="${a(item.url)}"${style({ color: block.color ?? "#4B4B4B", fontSize: block.fontSize ?? 13, textDecoration: "none" })}>${t(item.label)}</Link>`
        ).join("\n")
      }\n${pad}</Section>`;

    case "rawhtml":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px" })}>\n${pad}  <div dangerouslySetInnerHTML={{ __html: \`${tl(block.html)}\` }} />\n${pad}</Section>`;

    case "countdown": {
      const units = ["DAYS", "HOURS", "MINS"];
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "16px 32px" })}>\n${pad}  <div style={{ backgroundColor: '${e(block.backgroundColor ?? "#1A1A1A")}', borderRadius: 10, padding: '24px 20px', textAlign: 'center' }}>\n${
        block.label ? `${pad}    <Text style={{ fontSize: 13, color: '${e(block.textColor ?? "#FFFFFF")}AA', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>${t(block.label)}</Text>\n` : ""
      }${pad}    <Text style={{ fontSize: 28, fontWeight: 700, color: '${e(block.textColor ?? "#FFFFFF")}' }}>⏱ ${units.join(" : ")}</Text>\n${pad}  </div>\n${pad}</Section>`;
    }

    case "rating": {
      // Clamp: these numbers come from the client
      const maxStars = Math.min(Math.max(Math.trunc(Number(block.maxStars ?? 5)) || 5, 1), 10);
      const value = Number(block.value) || 0;
      const stars = Array.from({ length: maxStars }, (_, i) => i < value ? "★" : "☆").join("");
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "12px 32px", textAlign: block.styles?.textAlign ?? "center" })}>\n${
        block.label ? `${pad}  <Text style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>${t(block.label)}</Text>\n` : ""
      }${pad}  <Text style={{ fontSize: ${block.size ?? 24}, color: '${e(block.starColor ?? "#F59E0B")}', margin: 0 }}>${stars}</Text>\n${pad}</Section>`;
    }

    case "progress":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "12px 32px" })}>\n${
        block.label || block.showPercent ? `${pad}  <Text style={{ fontSize: 12, color: '#4B4B4B', marginBottom: 4 }}>${t(block.label ?? "")}${block.showPercent ? ` ${block.value}%` : ""}</Text>\n` : ""
      }${pad}  <div style={{ width: '100%', height: ${block.height ?? 8}, backgroundColor: '${e(block.backgroundColor ?? "#E5E5E3")}', borderRadius: 999 }}>\n${pad}    <div style={{ width: '${e(block.value)}%', height: '100%', backgroundColor: '${e(block.barColor ?? "#B8401F")}', borderRadius: 999 }} />\n${pad}  </div>\n${pad}</Section>`;

    case "badge":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px", textAlign: block.styles?.textAlign ?? "left" })}>\n${pad}  <span${style({ display: "inline-block", padding: "4px 10px", backgroundColor: block.backgroundColor ?? "#B8401F", color: block.textColor ?? "#FFFFFF", fontSize: block.fontSize ?? 11, fontWeight: 700, borderRadius: block.borderRadius ?? 4, letterSpacing: 0.5, textTransform: "uppercase" })}>${t(block.text)}</span>\n${pad}</Section>`;

    case "accordion":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px" })}>\n${
        block.items.map((item) => `${pad}  <div style={{ borderBottom: '1px solid ${e(block.accentColor ?? "#B8401F")}22', padding: '12px 0' }}>\n${pad}    <Text style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A', margin: 0 }}>${t(item.title)}</Text>\n${pad}    <Text style={{ fontSize: 13, color: '#4B4B4B', lineHeight: 1.6, margin: '6px 0 0' }}>${t(item.content)}</Text>\n${pad}  </div>`).join("\n")
      }\n${pad}</Section>`;

    case "map":
      return `${pad}<Section${style({ padding: block.styles?.padding ?? "8px 32px", textAlign: "center" })}>\n${pad}  <Link href="https://maps.google.com/?q=${encodeURIComponent(block.address)}">\n${pad}    <Img src="https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(block.address)}&zoom=${block.zoom ?? 14}&size=${block.width ?? 600}x${block.height ?? 200}&key=YOUR_API_KEY" alt="${a(block.address)}" width={${block.width ?? 600}} height={${block.height ?? 200}}${style({ borderRadius: block.borderRadius ?? 8, display: "block", margin: "0 auto" })} />\n${pad}  </Link>\n${pad}</Section>`;

    default:
      return `${pad}{/* Block: ${(block as EmailBlock).type} */}`;
  }
}
