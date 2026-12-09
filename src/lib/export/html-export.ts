import { REPO_URL } from "@/lib/site";

const MAILCRAFT_COMMENT = `<!-- Built with MailCraft — ${REPO_URL} -->`;

const MAILCRAFT_BADGE = `
<table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:32px;text-align:center">
  <tr>
    <td align="center" style="padding:16px 0;font-family:Arial,sans-serif;font-size:11px;color:#9CA3AF;line-height:18px">
      Powered by <a href="${REPO_URL}" style="color:#E85D3A;text-decoration:none;font-weight:600">MailCraft</a>
    </td>
  </tr>
</table>
`;

export function addBadgeToHtml(html: string): string {
  let result = html;

  // Add HTML comment after <!DOCTYPE> or at the very beginning
  const doctypeEnd = result.indexOf(">") + 1;
  if (result.toLowerCase().startsWith("<!doctype")) {
    result = result.slice(0, doctypeEnd) + "\n" + MAILCRAFT_COMMENT + result.slice(doctypeEnd);
  } else {
    result = MAILCRAFT_COMMENT + "\n" + result;
  }

  // Add visible badge before closing </body> or at the end
  const bodyCloseIdx = result.lastIndexOf("</body>");
  if (bodyCloseIdx >= 0) {
    result = result.slice(0, bodyCloseIdx) + MAILCRAFT_BADGE + result.slice(bodyCloseIdx);
  } else {
    result += MAILCRAFT_BADGE;
  }

  return result;
}

/**
 * Convert HTML email to plain text suitable for email multipart/alternative.
 * Preserves structure, headings, lists, links, and buttons as readable text.
 *
 * Single pass over the input (no backtracking regexes), so the cost stays
 * linear whatever HTML a user puts in a raw HTML block.
 */
const MAX_OPEN = 32;

export function generatePlainText(html: string): string {
  const out: string[] = [];
  // Open elements whose text we collect: headings, links
  const stack: { tag: string; href?: string; button?: boolean; start: number }[] = [];
  let i = 0;
  const n = html.length;

  const lower = html.toLowerCase();
  const skipUntil = (needle: string, from: number) => {
    const end = lower.indexOf(needle, from);
    return end === -1 ? n : end + needle.length;
  };

  while (i < n) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      out.push(html.slice(i));
      break;
    }
    if (lt > i) out.push(html.slice(i, lt));

    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      i = end === -1 ? n : end + 3;
      continue;
    }
    const gt = html.indexOf(">", lt + 1);
    if (gt === -1) {
      // Not a tag: keep the rest as text
      out.push(html.slice(lt));
      break;
    }
    const raw = html.slice(lt + 1, gt);
    i = gt + 1;
    const closing = raw.startsWith("/");
    const nameMatch = /^\/?\s*([a-zA-Z][a-zA-Z0-9]*)/.exec(raw);
    if (!nameMatch) continue;
    const tag = nameMatch[1].toLowerCase();

    if (!closing && (tag === "style" || tag === "script" || tag === "head")) {
      i = skipUntil(`</${tag}`, i);
      const close = html.indexOf(">", i);
      i = close === -1 ? n : close + 1;
      continue;
    }

    if (/^h[1-6]$/.test(tag) || tag === "a") {
      if (!closing) {
        if (stack.length >= MAX_OPEN) continue;
        const attr = (name: string) =>
          new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i").exec(raw)?.[1];
        stack.push({
          tag,
          href: attr("href"),
          button: /\bbutton\b/i.test(attr("class") ?? ""),
          start: out.length,
        });
        continue;
      }
      let idx = stack.length - 1;
      while (idx >= 0 && stack[idx].tag !== tag) idx--;
      if (idx === -1) continue;
      const [open] = stack.splice(idx);
      const inner = out.splice(open.start).join("");
      const clean = decodeEntities(inner).replace(/\s+/g, " ").trim();
      if (tag === "h1") {
        out.push(`\n${clean.toUpperCase()}\n${"=".repeat(Math.min(clean.length, 60))}\n\n`);
      } else if (tag !== "a") {
        out.push(`\n${clean}\n${"-".repeat(Math.min(clean.length, 40))}\n\n`);
      } else if (open.href && open.button) {
        out.push(`\n[ ${clean} ] → ${open.href}\n`);
      } else if (open.href && clean !== open.href && `mailto:${clean}` !== open.href) {
        out.push(`${clean} (${open.href})`);
      } else {
        out.push(clean);
      }
      continue;
    }

    switch (tag) {
      case "li":
        out.push(closing ? "\n" : "  - ");
        break;
      case "ul":
      case "ol":
      case "br":
      case "div":
      case "tr":
        if (tag === "br" || closing) out.push("\n");
        break;
      case "p":
        if (closing) out.push("\n\n");
        break;
      case "td":
        if (closing) out.push("  ");
        break;
      case "hr":
        out.push("\n────────────────────────────────\n");
        break;
      case "img": {
        const alt = /\balt\s*=\s*"([^"]*)"/i.exec(raw)?.[1];
        if (alt) out.push(`[${alt}]`);
        break;
      }
    }
  }

  return decodeEntities(out.join(""))
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const ENTITIES: Record<string, string> = {
  nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'",
  middot: "·", copy: "©", mdash: "—", ndash: "–", rarr: "→", bull: "•",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#\d{1,7}|[a-z]{2,8}|#39);/gi, (m, name: string) => {
    if (name.startsWith("#") && name !== "#39") {
      const code = Number(name.slice(1));
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[name.toLowerCase()] ?? m;
  });
}
