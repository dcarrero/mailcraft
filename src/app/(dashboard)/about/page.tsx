import { APP_VERSION, REPO_URL } from "@/lib/site";

export const metadata = { title: "About" };
export default function AboutPage() {
  return (
    <div className="p-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-[1.75rem] text-text-primary">
          About MailCraft
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          The free email template builder you&apos;ll love.
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {/* What is MailCraft */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">What is MailCraft?</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              MailCraft is a free, open source platform for creating professional email templates
              with a visual drag &amp; drop editor. It features 30 block types, a brand kit system,
              27 ready-to-use templates, and exports production-ready HTML
              compatible with any email service provider.
            </p>
          </section>

          {/* Key Features */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">Key Features</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                { title: "Visual Editor", desc: "30 block types with drag & drop" },
                { title: "Brand Kit", desc: "Colors, fonts, logos — one click" },
                { title: "Template Gallery", desc: "27+ pro templates to clone" },
                { title: "React Email", desc: "Production JSX under the hood" },
                { title: "Code Views", desc: "JSX, HTML, plain text preview" },
                { title: "Export & Test", desc: "Download HTML or send test emails" },
              ].map((f) => (
                <div key={f.title} className="rounded-[var(--radius-sm)] border border-border p-3">
                  <p className="text-sm font-semibold text-text-primary">{f.title}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{f.desc}</p>
                </div>
              ))}
            </ul>
          </section>

          {/* Technology */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">Built With</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Next.js 15, React Email, PostgreSQL, Prisma, CodeMirror 6, @dnd-kit, Nodemailer, Tailwind CSS.
            </p>
          </section>

          {/* Company */}
          <section>
            <h2 className="text-lg font-semibold text-text-primary">Who We Are</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              MailCraft is built and operated by{" "}
              <a href="https://colorvivo.com" className="font-medium text-accent hover:underline">
                Color Vivo Internet, SL
              </a>
              , a software company based in Spain. We build tools that make the web
              more accessible and beautiful for everyone.
            </p>
            <div className="mt-4 rounded-[var(--radius-md)] border border-border bg-border-muted/30 p-4">
              <p className="text-sm font-semibold text-text-primary">Color Vivo Internet, SL</p>
              <p className="mt-1 text-xs text-text-muted">CIF: ESB13340724</p>
              <p className="text-xs text-text-muted">Calle Mesones 9, 13640 Herencia (Ciudad Real), Spain</p>
              <p className="mt-2 text-xs text-text-muted">
                <a href="https://colorvivo.com" className="text-accent hover:underline">colorvivo.com</a>
                {" "}&middot;{" "}
                <a href="https://colorvivo.com/contacto/" className="text-accent hover:underline">Contact us</a>
              </p>
            </div>
          </section>

          {/* Version */}
          <section className="border-t border-border pt-6">
            <p className="text-xs text-text-muted">
              MailCraft v{APP_VERSION} &mdash; <a href={REPO_URL} className="text-accent hover:underline">open source on GitHub</a> (AGPL-3.0) &mdash; Made with &#10084;&#65039; from Madrid &amp; Herencia (Ciudad Real) &mdash; Spain
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
