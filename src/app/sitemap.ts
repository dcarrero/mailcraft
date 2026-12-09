import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Read the site URL at request time, not at build time
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  return ["", "/login", "/privacy", "/terms", "/cookies", "/legal"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" ? "weekly" : "yearly",
    priority: path === "" ? 1 : 0.3,
  }));
}
