<div align="center">

# MailCraft

**Open source email template builder with a visual drag & drop editor, powered by React Email.**

[Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Español](README.es.md)

![Version](https://img.shields.io/badge/version-0.10.0-B8401F) ![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue) ![Next.js 16](https://img.shields.io/badge/Next.js-16-black)

</div>

---

MailCraft lets you design responsive HTML emails without writing code. You build the email with blocks, see the result live, and export clean HTML, plain text or React Email JSX. Free software, released under the AGPL-3.0.

![MailCraft visual editor: block list, email canvas and properties panel](docs/screenshots/editor-visual.webp)

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/editor-preview.webp" alt="Live preview of the email as it will be sent"><br><sub><b>Preview</b>: the email exactly as it will be sent</sub></td>
    <td width="50%"><img src="docs/screenshots/editor-code.webp" alt="React Email JSX generated from the visual design"><br><sub><b>Code</b>: React Email JSX, HTML and plain text, generated as you edit</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/gallery.webp" alt="Gallery of ready-made email templates by category"><br><sub><b>Gallery</b>: 27 templates to start from, by category</sub></td>
    <td width="50%"><img src="docs/screenshots/export.webp" alt="Export dialog with HTML and plain text downloads"><br><sub><b>Export</b>: download HTML or plain text, or send a test email</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/brand-kit.webp" alt="Brand kits with primary and secondary colors and font"><br><sub><b>Brand kit</b>: your colors and fonts, applied to any template</sub></td>
    <td width="50%"></td>
  </tr>
</table>

## Features

- **Visual editor** with 30 block types: text, headings, buttons, images, columns, tables, cards, hero, video, quote, countdown, rating, progress, badge, accordion, map, signature, menu, raw HTML and more
- **Drag & drop** from the sidebar, between columns and within the canvas, with undo/redo
- **Header and footer presets**: 12 header layouts and 10 footer layouts
- **Five views**: Visual, Preview, React JSX, HTML and Plain Text
- **Interface in English and Spanish**: follows the browser language, and can be changed in Settings or in the footer
- **Gallery** of 27 ready-made templates (welcome, transactional, newsletter, marketing, notifications…), one click to clone
- **Brand kits**: colors, logo, fonts and footer applied to the whole template, with 20 presets and 29 fonts
- **Export** to HTML or plain text, and send a test email to yourself
- **Sign in** with magic link (SMTP or Resend), Google or GitHub

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styles | Tailwind CSS 4, shadcn/ui |
| Email engine | React Email |
| Database | PostgreSQL with Prisma 7 |
| Auth | Auth.js (NextAuth v5) |
| Editor | dnd-kit, CodeMirror 6 |
| Tests | Vitest |

## Quick start

You need **Node.js 22+** and a **PostgreSQL** database.

```bash
git clone https://github.com/dcarrero/mailcraft.git
cd mailcraft
npm install
cp .env.example .env        # then edit DATABASE_URL and AUTH_SECRET
npx prisma migrate deploy
npm run dev
```

Open <http://localhost:3000>. To sign in locally without sending emails, add `ENABLE_DEV_LOGIN="true"` to `.env`: it only works in development and lets you sign in with any address. Without email settings, magic links are printed to the console.

### With Docker

```bash
docker compose up --build
```

The app runs at <http://localhost:8201> with its own PostgreSQL. Set `POSTGRES_PASSWORD` and `AUTH_SECRET` in `.env` first. This setup is **for local development only**: it enables the dev login.

## Configuration

Every variable is documented in [`.env.example`](.env.example).

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Session secret. Generate it with `openssl rand -base64 32` |
| `AUTH_URL` | Yes (prod) | Public URL of the site |
| `NEXT_PUBLIC_SITE_URL` | No | Public URL used in metadata, sitemap and emails. Defaults to `AUTH_URL`. Read at build time |
| `EMAIL_FROM` | No | Sender, e.g. `MailCraft <noreply@your-domain.com>`. Defaults to `noreply@` your domain |
| `AUTH_TRUST_HOST` | Behind a proxy | `true` when running behind nginx or similar |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | One email option | Send email through any SMTP server |
| `AUTH_RESEND_KEY` | One email option | Send email through [Resend](https://resend.com) |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | No | Google sign-in |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | No | GitHub sign-in |
| `MAGIC_LINK_DAILY_LIMIT` | No | Global daily cap of sign-in emails (default 80) |
| `TEST_EMAIL_GLOBAL_DAILY_LIMIT` | No | Global daily cap of test emails (default 20) |
| `TRUSTED_IP_HEADER` | No | Header with the real client IP, e.g. `cf-connecting-ip` behind Cloudflare |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 ID (cookieless). Read at build time |
| `ENABLE_DEV_LOGIN` | No | `true` enables instant login. Ignored in production builds |
| `LEGAL_OPERATOR_NAME`, `LEGAL_OPERATOR_ADDRESS`, `LEGAL_CONTACT_EMAIL`, `LEGAL_JURISDICTION`… | Before going live | Your details for the legal pages (see below) |

## Deployment

### Easypanel

The repository includes a production [`Dockerfile`](Dockerfile), so Easypanel can build it directly:

1. In your project, add a **Postgres** service and copy its internal connection URL.
2. Add an **App** service. As source, choose this GitHub repository (or your fork), branch `main`. As build method, choose **Dockerfile** (path `Dockerfile`).
3. In **Environment**, set at least:
   ```
   DATABASE_URL=postgresql://...        # internal URL of the Postgres service
   AUTH_SECRET=...                      # openssl rand -base64 32
   AUTH_URL=https://your-domain.com
   AUTH_TRUST_HOST=true
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```
   plus one email option (`SMTP_*` or `AUTH_RESEND_KEY`) and `EMAIL_FROM`. `NEXT_PUBLIC_*` values are used at build time, so redeploy after changing them.
4. In **Domains**, add your domain pointing to port **3000**.
5. Deploy. On every start the container applies pending migrations (with a small script compatible with `prisma migrate deploy`, so the image does not carry the Prisma CLI) and then starts the server. Set `RUN_MIGRATIONS=false` to skip that step.

### Docker

```bash
docker build -t mailcraft --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.com .
docker run -p 3000:3000 --env-file .env mailcraft
```

Put it behind a reverse proxy (Easypanel, Coolify and Dokploy already do): the app trusts the proxy's `X-Forwarded-For` for per-IP limits. The image runs as a non-root user, has a health check and applies migrations on start. The same image works on Coolify, Dokploy or any container platform.

### Node.js

```bash
npm ci
npx prisma generate
npx prisma migrate deploy
npm run build
node .next/standalone/server.js   # copy public/ and .next/static/ next to it
```

Behind a reverse proxy, set `AUTH_URL`, `AUTH_SECRET` and `AUTH_TRUST_HOST=true`, and make sure the proxy sends `X-Real-IP` so rate limits see the real client address.

## Legal pages

`/legal`, `/privacy`, `/terms` and `/cookies` are **generic templates**. They take your details from the `LEGAL_*` variables in [`.env.example`](.env.example) and list only the providers your instance actually uses (email, OAuth, analytics). Until `LEGAL_OPERATOR_NAME` and `LEGAL_CONTACT_EMAIL` are set, they show a notice. They are not legal advice: have them reviewed for your jurisdiction before going live.

## How rendering stays safe

Templates are stored as a visual document (JSON). On the server, that document is turned into React Email JSX and rendered by a **safe interpreter** (`src/lib/rendering/safe-jsx-renderer.tsx`): it parses the JSX with Babel and only understands allowed elements, literal values and plain objects. Template code is never executed on the server: no `eval`, no `new Function`, no `vm`. Previews are shown in sandboxed iframes without scripts. Security tests live in `src/lib/rendering/__tests__/`.

## Project structure

```
src/
├── app/                  # Routes, pages and API handlers (App Router)
│   ├── (auth)/           # Login and verification
│   ├── (dashboard)/      # Dashboard, templates, gallery, brand kit, settings
│   └── api/              # Auth, preview compilation, gallery previews
├── components/           # Editor, gallery, brand kit, export, UI
├── lib/
│   ├── auth/             # Auth.js configuration
│   ├── rendering/        # Safe renderer and security tests
│   ├── templates/        # Gallery templates and server actions
│   ├── validation/       # Zod schemas for server actions
│   └── ...               # Email, export, brand kit, rate limiting, plans
└── generated/prisma/     # Generated Prisma client (not committed)
prisma/                   # Schema and migrations
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm run start` | Start the production build |
| `npm run test` | Run tests (Vitest) |
| `npm run lint` | ESLint |

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. To report a vulnerability, please follow [SECURITY.md](SECURITY.md) and do not open a public issue.

## License

MailCraft is free software released under the [GNU Affero General Public License v3.0](LICENSE). You can use, modify and self-host it. If you run a modified version as a network service, the AGPL requires you to make your source code available to its users.

## Author

Created and maintained by **David Carrero F-B** ([@dcarrero](https://github.com/dcarrero)).

Made with ❤️ from Madrid & Herencia (Ciudad Real), Spain.

## Sponsors

MailCraft is possible thanks to:

- **[ColorVivo.com](https://colorvivo.com)**: Color Vivo Internet, SL, the company behind MailCraft.
- **[Stackscale.com](https://stackscale.com)**: European private cloud and bare-metal infrastructure.
