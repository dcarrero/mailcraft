import { APP_VERSION, REPO_URL } from "@/lib/site";
import { getT } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/translate";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("About") };
}

const FEATURES = [
  { title: msg("Visual Editor"), desc: msg("30 block types with drag & drop") },
  { title: msg("Brand Kit"), desc: msg("Colors, fonts, logos — one click") },
  { title: msg("Template Gallery"), desc: msg("27+ pro templates to clone") },
  { title: "React Email", desc: msg("Production JSX under the hood") },
  { title: msg("Code Views"), desc: msg("JSX, HTML, plain text preview") },
  { title: msg("Export & Test"), desc: msg("Download HTML or send test emails") },
];

export default async function AboutPage() {
  const t = await getT();
  const [builtBefore, builtAfter] = t(
    "MailCraft is built and operated by {company}, a software company based in Spain. We build tools that make the web more accessible and beautiful for everyone."
  ).split("{company}");
  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-[1.75rem] text-text-primary">
          {t("About MailCraft")}
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          {t("The free email template builder you'll love.")}
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {/* What is MailCraft */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">{t("What is MailCraft?")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {t(
                "MailCraft is a free, open source platform for creating professional email templates with a visual drag & drop editor. It features 30 block types, a brand kit system, 27 ready-to-use templates, and exports production-ready HTML compatible with any email service provider."
              )}
            </p>
          </section>

          {/* Key Features */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">{t("Key Features")}</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.title} className="rounded-[var(--radius-sm)] border border-border p-3">
                  <p className="text-sm font-semibold text-text-primary">{t(f.title)}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{t(f.desc)}</p>
                </div>
              ))}
            </ul>
          </section>

          {/* Technology */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">{t("Built With")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Next.js 15, React Email, PostgreSQL, Prisma, CodeMirror 6, @dnd-kit, Nodemailer, Tailwind CSS.
            </p>
          </section>

          {/* Company */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">{t("Who We Are")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {builtBefore}
              <a href="https://colorvivo.com" className="font-medium text-accent hover:underline">
                Color Vivo Internet, SL
              </a>
              {builtAfter}
            </p>
            <div className="mt-4 rounded-[var(--radius-md)] border border-border bg-border-muted/30 p-4">
              <p className="text-sm font-semibold text-text-primary">Color Vivo Internet, SL</p>
              <p className="mt-1 text-xs text-text-muted">CIF: ESB13340724</p>
              <p className="text-xs text-text-muted">Calle Mesones 9, 13640 Herencia (Ciudad Real), {t("Spain")}</p>
              <p className="mt-2 text-xs text-text-muted">
                <a href="https://colorvivo.com" className="text-accent hover:underline">colorvivo.com</a>
                {" "}&middot;{" "}
                <a href="https://colorvivo.com/contacto/" className="text-accent hover:underline">{t("Contact us")}</a>
              </p>
            </div>
          </section>

          {/* Version */}
          <section className="border-t border-border pt-6">
            <p className="text-xs text-text-muted">
              MailCraft v{APP_VERSION} &mdash;{" "}
              <a href={REPO_URL} className="text-accent hover:underline">{t("open source on GitHub")}</a> (AGPL-3.0) &mdash;{" "}
              {t("Made with ❤️ from Madrid & Herencia (Ciudad Real)")} &mdash; {t("Spain")}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
