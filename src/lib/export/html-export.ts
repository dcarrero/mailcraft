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
 */
export function generatePlainText(html: string): string {
  let text = html;

  // Remove non-visible content
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  text = text.replace(/<!--[\s\S]*?-->/g, "");

  // Headings → UPPERCASE with underline
  text = text.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, c) => {
    const clean = c.replace(/<[^>]+>/g, "").trim();
    return `\n${clean.toUpperCase()}\n${"=".repeat(Math.min(clean.length, 60))}\n\n`;
  });
  text = text.replace(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>/gi, (_, c) => {
    const clean = c.replace(/<[^>]+>/g, "").trim();
    return `\n${clean}\n${"-".repeat(Math.min(clean.length, 40))}\n\n`;
  });

  // Lists
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "  - $1\n");
  text = text.replace(/<\/?[ou]l[^>]*>/gi, "\n");

  // Buttons → [LABEL] (url)
  text = text.replace(
    /<a[^>]*href="([^"]*)"[^>]*class="[^"]*button[^"]*"[^>]*>([\s\S]*?)<\/a>/gi,
    (_, href, label) => `\n[ ${label.replace(/<[^>]+>/g, "").trim()} ] → ${href}\n`
  );

  // Links → text (url)
  text = text.replace(
    /<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    (_, href, label) => {
      const clean = label.replace(/<[^>]+>/g, "").trim();
      // Skip if link text is same as URL
      if (clean === href || `mailto:${clean}` === href) return clean;
      return `${clean} (${href})`;
    }
  );

  // Images → [alt text]
  text = text.replace(/<img[^>]*alt="([^"]*)"[^>]*>/gi, "[$1]");
  text = text.replace(/<img[^>]*>/gi, "");

  // Line breaks and block elements
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<\/p>/gi, "\n\n");
  text = text.replace(/<\/div>/gi, "\n");
  text = text.replace(/<\/tr>/gi, "\n");
  text = text.replace(/<\/td>/gi, "  ");
  text = text.replace(/<hr[^>]*>/gi, "\n────────────────────────────────\n");

  // Strip remaining tags
  text = text.replace(/<[^>]+>/g, "");

  // Decode HTML entities
  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&middot;/g, "·")
    .replace(/&copy;/g, "©")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rarr;/g, "→")
    .replace(/&bull;/g, "•")
    .replace(/&#\d+;/g, (m) => String.fromCharCode(parseInt(m.slice(2, -1))));

  // Clean up whitespace
  text = text
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text;
}
