import type { NextConfig } from "next";
import pkg from "./package.json";

const isDev = process.env.NODE_ENV !== "production";
const GA = "https://www.googletagmanager.com";

// Next.js needs inline scripts for hydration; without per-request nonces
// (which would make every page dynamic) 'unsafe-inline' is required.
// Sources are still limited to this origin and Google Analytics.
// Email previews render in sandboxed srcdoc iframes, which inherit this
// policy: user templates may load images, fonts and styles from anywhere.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${GA}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https: http:",
  "font-src 'self' data: https:",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com ${GA}${isDev ? " ws: wss:" : ""}`,
  "frame-src 'self'",
  "worker-src 'self' blob:",
  // Gallery cards embed /api/gallery-preview in same-origin iframes
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  env: { NEXT_PUBLIC_APP_VERSION: pkg.version },
  // No next/image in the app: skip the optimizer (and sharp in the image)
  images: { unoptimized: true },
  outputFileTracingExcludes: { "*": ["node_modules/sharp/**", "node_modules/@img/**"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Static gallery assets change only with a release
      {
        source: "/gallery/:file*.png",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      // Gallery previews are email HTML: no scripts, no same-origin access
      {
        source: "/api/gallery-preview/:path*",
        headers: [{ key: "Content-Security-Policy", value: "sandbox" }],
      },
    ];
  },
};

export default nextConfig;
