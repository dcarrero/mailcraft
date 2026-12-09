import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

// Read the site URL at request time, not at build time
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard/", "/templates/", "/brand-kit/", "/settings/", "/exports/", "/api-keys/", "/login"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
