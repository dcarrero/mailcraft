import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { getSiteUrl, REPO_URL } from "@/lib/site";
import { getLocale, getT } from "@/lib/i18n/server";
import { messagesFor } from "@/lib/i18n/messages";
import { I18nProvider } from "@/lib/i18n/client";

// Fonts are downloaded at build time and served from this site:
// no request to Google from the visitor's browser.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false, // only used in the editor's code views
});
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MailCraft — Open Source Email Template Builder",
    template: "%s | MailCraft",
  },
  description: "Build beautiful email templates with a visual drag & drop editor. 30 block types, brand kit, 27 templates, React Email code. Free and open source.",
  keywords: ["email template builder", "email editor", "drag and drop email", "react email", "html email", "newsletter builder", "email design", "free email builder"],
  authors: [{ name: "Color Vivo Internet, SL", url: "https://colorvivo.com" }],
  creator: "Color Vivo Internet, SL",
  publisher: "MailCraft",
  metadataBase: new URL(getSiteUrl()),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: getSiteUrl(),
    siteName: "MailCraft",
    title: "MailCraft — Open Source Email Template Builder",
    description: "Build beautiful email templates with a visual drag & drop editor. 30 block types, brand kit, 27 templates. Free and open source.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MailCraft — Open Source Email Template Builder",
    description: "Build beautiful email templates visually. 30 blocks, brand kit, React Email. Free.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon",
  },
};

// Validated so the value can never break out of the inline script
const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "")
  ? process.env.NEXT_PUBLIC_GA_ID
  : null;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const t = await getT();
  return (
    <html lang={locale} className={`h-full ${geistMono.variable} ${instrumentSans.variable} ${instrumentSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "MailCraft",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: getSiteUrl(),
              description: "Free, open source email template builder with visual drag & drop editor. 30 block types, brand kit, 27 templates, React Email.",
              codeRepository: REPO_URL,
              license: "https://www.gnu.org/licenses/agpl-3.0.html",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "EUR",
                description: "Free plan with up to 6 email templates",
              },
              author: {
                "@type": "Organization",
                name: "Color Vivo Internet, SL",
                url: "https://colorvivo.com",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Calle Mesones 9",
                  addressLocality: "Herencia",
                  addressRegion: "Ciudad Real",
                  postalCode: "13640",
                  addressCountry: "ES",
                },
              },
            }),
          }}
        />
        {/* Google Analytics 4 — cookieless, only if NEXT_PUBLIC_GA_ID is set */}
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}', {
                    client_storage: 'none',
                    anonymize_ip: true
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="noise-bg min-h-full">
        <a
          href="#main"
          className="sr-only z-[100] rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-text-inverse focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          {t("Skip to content")}
        </a>
        <I18nProvider locale={locale} messages={messagesFor(locale)}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
