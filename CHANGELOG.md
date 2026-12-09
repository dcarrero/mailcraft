# Changelog

All notable changes to MailCraft are documented here.

## [1.0.0] — 2026-12-09

First stable release: the editor, gallery, brand kits, export, sign-in, the Spanish interface and the self-hosting setup (Docker, migrations) are complete, covered by unit, security and end-to-end tests, and checked on every push by CI and CodeQL.

### Changed
- **Node.js 24 or newer is required** (was 22). The Docker image runs on Node.js 26; CI tests the minimum version (24) and the end-to-end tests run on 26
- TypeScript 6, ESLint 10 and Node.js 24 types. TypeScript 7 is not used yet because the Next.js lint rules do not support it

### Removed
- Unused code reported by the new linter (an unused prop of the gallery "Use this template" button and an unused editor action) and two lint directives that are no longer needed

## [0.10.0] — 2026-12-09

### Added
- **Interface in Spanish.** MailCraft follows the browser language (English or Spanish) and the choice can be changed in Settings or in the footer; it is saved in a cookie. Everything the user reads is translated: navigation, editor and properties panel, block names, dialogs, messages and errors from the server, validation, the sign-in email, the landing page, the gallery, sign-in and the legal pages (with their own Spanish text). Dates follow the language too. The email content itself (template texts, default blocks) is not translated
- A test fails when a text has no Spanish entry, when placeholders differ or when an entry is no longer used; end-to-end tests cover the language detection and both switchers

### Changed
- The code block's language field is labelled "Code language"

## [0.9.10] — 2026-12-09

### Added
- **End-to-end tests** with Playwright against the production build and a real database: creating a template, typing text with special characters, preview, saving and reloading, the keyboard in the visual editor, the export dialog, cloning from the gallery, the gallery search, sign-in redirects and the mobile menu. They run in CI on every push and pull request (see CONTRIBUTING.md)

### Accessibility
- Every text area in the properties panel has an accessible name (content, description, accordion questions and answers), and the accordion's remove buttons are labelled

## [0.9.9] — 2026-12-09

### Fixed
- **Text with `{`, `}`, `<` or `>` broke the email**: merge tags like `Hi {first_name}`, `Price < 10` or a button labelled `Buy } now` made the preview fail and the export impossible. The visual editor now escapes everything the user types according to where it lands in the generated template (text, attribute, string, raw HTML or code), so it renders exactly as typed. Raw HTML blocks keep backticks, backslashes and `${…}` intact

### Security
- Fixed the three findings of the first CodeQL analysis: incomplete escaping in the template generator (could not run code, since templates are interpreted, but could change the template's structure), a file path built from the requested slug instead of the registry entry, and the brand kit logo preview now only loads `http(s)` URLs

## [0.9.8] — 2026-12-09

### Changed
- **Babel 8** for the parser of the template interpreter, and **Vitest 5**. `@types/node` now matches the minimum supported Node.js (22)

### Added
- **CodeQL** security analysis on every push and pull request, and weekly
- The `main` branch is protected: CI must pass, no force pushes or deletion
- Test that runs every gallery template along the whole path a user takes: gallery page, clone into the visual editor, save and export

## [0.9.7] — 2026-12-09

### Added
- Screenshots of the editor, preview, generated code, gallery, export and brand kit in both READMEs

### Fixed
- **Columns without a width** (common in gallery templates) were imported as 50%, so the preview and the exported email did not match the editor. They now take the space the other columns leave, in the editor and in the email. Column widths only accept plain sizes (`48px`, `50%`)
- The selected block's toolbar sits on the right edge, so it no longer covers the text of the block above
- Selectors in the properties panel (such as Font) show the current value when it was set elsewhere (brand kit, imported template), instead of the first option

## [0.9.6] — 2026-12-09

### Performance
- **Database indexes** for the queries the app runs most: templates by user ordered by last change (dashboard and template list), export history and the daily send limit (by user and date), brand kits by user, and sign-in accounts by user (also used when an account is deleted). The new migration is applied on start like the others

## [0.9.5] — 2026-12-09

Performance release, plus one security fix found while porting the attack tests.

### Security
- **Links with hidden `javascript:`**: a URL like `java&#x09;script:…` (a tab inside the scheme) got past the link filter, and browsers drop that tab and run it. URLs are now compared the way the browser reads them (without tabs, newlines or control characters), and `data:` URLs are only allowed for images
- The attack tests (code execution, globals, prototype pollution, XSS) now run against the renderer the server actually uses; they used to test a validator that nothing called any more

### Performance
- **Docker image from 662 MB to 309 MB**: migrations run with a small script on the app's own database driver, compatible with `prisma migrate deploy` (same table, checksums and lock), instead of the Prisma CLI; each migration now runs in a transaction. The unused image optimizer (sharp) is no longer shipped
- **Fonts served by the app**: no request to Google Fonts from the visitor's browser and no render-blocking CSS import
- **Editor**: the preview is only compiled when the Preview, HTML or Text tab is open, and an edit cancels the request in flight; the JSX is only generated on its tab. Editing one block no longer re-renders the others
- `package.json` is no longer bundled into the browser code (only the version number)
- Gallery thumbnails are cached for a week
- Removed unused code (an old client renderer that used `new Function`, an old editor and preview, the unused validator) and seven unused dependencies

### Fixed
- With a brand kit selected, a new block got its brand colors applied to the previous last block instead of itself

### Changed
- `prisma` moved to development dependencies; Docker images on Node.js 26 and CI actions updated

## [0.9.4] — 2026-12-09

Accessibility release (WCAG 2.2 AA review).

### Changed
- **New accent color** `#B8401F` (hover `#9A3418`), replacing `#E85D3A`: white text on it now reaches 5.5:1 contrast (it was 3.5:1). Success, warning and error colors darkened to pass 4.5:1 too. New blocks and templates use the new accent by default; existing templates keep their colors

### Accessibility
- **Visual editor without a mouse**: blocks can be focused with Tab, moved between with the arrow keys, selected with Enter, edited with Enter or F2, reordered with Alt+arrows and deleted with Delete. Blocks also get "Move up" and "Move down" buttons, and the drag handle works with the keyboard
- **Dialogs** (export, new template) use the native `<dialog>`: focus stays inside, Escape and a backdrop click close them, and focus returns to the button that opened them
- **Visible focus** on every control (2 px outline), including fields that used to hide it
- **Labels** for every field in the properties panel, brand kit form, sign-in, search and new template; switches with `role="switch"`, alignment and filters with their pressed state, tabs with `role="tab"`
- **Names** for every icon-only button and link (back, close, edit, delete, pagination…); decorative icons hidden from screen readers
- **Status messages** (saved, errors, export results) are announced
- **Mobile**: the sidebar becomes a menu drawer below 768 px; the editor explains that it needs a wider screen
- **Structure**: a "Skip to content" link, a `<main>` landmark on every page, a title per page, headings in the editor and properties panel, `aria-current` in the navigation, `scope` on table headers
- **Target size**: block toolbar, list controls, color pickers and switches are at least 24×24 px
- Gallery preview iframes no longer add tab stops; hidden card actions appear on keyboard focus
- Respects `prefers-reduced-motion`

## [0.9.3] — 2026-12-09

### Security
- `effect` forced to 3.22.6 (GHSA-7589-6fvf-x4pw, ReDoS) in the app and in the Docker migration image. It is only used by the Prisma CLI
- Vitest 4.1.12 (development only): fixes advisories in `vitest`, `@vitest/mocker` and `tinypool`. `npm audit` reports no vulnerabilities

## [0.9.2] — 2026-12-09

Bug fixes found in a usability review.

### Fixed
- **Blocks deleted by accident**: Backspace/Delete only removes the selected block when the focus is on the canvas, not on a dropdown, a button, another tab (Preview, HTML…) or an open dialog. Undo/redo no longer hijack the native undo inside text fields; Ctrl+Y also redoes
- **Lost changes**: pending changes are saved when leaving the editor, the browser asks before closing a tab with unsaved changes, and Export saves first so it never exports an older version
- **Silent errors**: saving, creating, deleting and cloning templates, brand kits, profile and brand kit selection now show what went wrong (including an expired session) instead of hanging on "Creating…" or doing nothing. Save errors show the reason and a Retry button; preview errors are shown above the preview
- **Sign in**: the form shows an error when the link could not be sent instead of always saying "check your email"; errors from expired links are explained; the page you were going to (`callbackUrl`) is kept; outdated beta texts removed; the email field has a label. The page is rendered per request, so OAuth buttons follow the runtime configuration
- **Social image**: `/opengraph-image` returned 500 and still showed an old domain; it now renders. Broken links to `/og-image.png` and `/apple-touch-icon.png` replaced by a generated Apple icon
- **Hydration error** on the templates list (dates are now shown in the visitor's time zone)
- **Gallery**: "View code" pointed to a missing page; it now opens the template source on GitHub. "Browse templates" on the home page goes to the public gallery, and visitors see a "Sign in" button. Cloning without a session takes you to sign in
- **Plan limit**: the reason is shown next to the disabled "New template" button
- The empty **API Keys** page was removed from the navigation
- Branded **404 page**

## [0.9.1] — 2026-12-09

Security release. Fixes the issues found in an audit of 0.9.0. Upgrading is recommended for any public instance.

### Security
- **Server crash with one request** (high): a rating block with a huge `maxStars` exhausted memory and killed the process. Every value inside a block is now validated (bounded strings, finite numbers in range, small arrays) and stars are clamped to 1–10
- **Server blocked by crafted content** (high): Markdown and code blocks with pathological input could keep the CPU busy for minutes. Each render now runs under a hard time limit (1.5 s) and a 2 MB output limit; users who keep hitting the limit are paused for 10 minutes. Field size limits: 20 KB for Markdown, text and code, 50 KB for raw HTML
- **Plain text and HTML formatting** rewritten as single-pass parsers, with no backtracking regular expressions
- **Atomic quotas and rate limits**: template and brand kit quotas, magic link limits and test email limits are now checked and recorded under PostgreSQL advisory locks, so concurrent requests can no longer exceed them
- **Sign-in lockout**: the global daily cap for magic links now only applies to new addresses, so it can no longer be used to lock existing users out
- **Client IP**: the proxy-appended `X-Forwarded-For` entry is now preferred over `X-Real-IP`
- **Request size**: `/api/compile` enforces a real byte limit while reading the body, even without `Content-Length`
- **Rate limits** for saving (60/min) and HTML export (30/min)
- **Test email global cap** is only consumed once the template has been found and rendered
- **Sessions** are re-checked against the database every 5 minutes: deleted accounts are signed out
- **Renderer**: `Heading as` only accepts `h1`–`h6`; font values cannot break out of the `<style>` tag
- **Middleware**: `/api-keys` is protected again (the matcher excluded every path starting with "api")
- **Profile name** validated with Zod
- **Content Security Policy** extended with `default-src`, `script-src`, `style-src`, `img-src`, `font-src`, `connect-src` and `frame-src`, plus `Cross-Origin-Opener-Policy`. Gallery previews are served with `Content-Security-Policy: sandbox`

### Infrastructure
- `docker-compose.yml` (development) binds its ports to `127.0.0.1` only
- Production image: health check, migration tooling owned by root and installed with the exact lockfile versions, npm and yarn removed from the runtime, process group fixed
- CI actions pinned by commit SHA, without persisted credentials; Dependabot for npm, GitHub Actions and Docker
- In development without an email provider, magic link URLs are printed to the console again

## [0.9.0] — 2026-12-09

First public open source release, under the GNU AGPL-3.0 license.

### Security
- **Server-side rendering no longer executes code.** Templates are rendered by a safe interpreter that parses the JSX and only understands static markup, literal values and plain objects. The old `/api/compile` endpoint ran user JSX with `new Function` without authentication; it now requires a session, is rate limited and only accepts the visual document
- **Test emails** go only to the signed-in user's own address, with limits of 3 per minute and 20 per day, so they cannot be used to relay spam
- **Persistent rate limits** for magic links (per email, per IP and a global daily cap) and for test emails, stored in PostgreSQL so they survive restarts
- **Server-side validation** with Zod for every server action: template names, ids, visual documents and brand kits
- **Free plan limit** enforced on the server, not only in the UI
- **Ownership checks**: a template can only use the owner's brand kits; soft-deleted records can no longer be edited
- **Dev login** requires `ENABLE_DEV_LOGIN=true` in addition to a non-production build
- **Security headers**: CSP (`frame-ancestors`, `base-uri`, `object-src`, `form-action`), HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`
- **Dependencies updated**: Next.js 16.5.1, Auth.js 5.0.0-beta.32, Nodemailer 10, Prisma 7.10, React Email 1.x

### Changed
- Gallery templates based on well-known brands now use generic fictional companies and logos
- Code and Markdown blocks now render correctly
- Google Analytics is optional and configured with `NEXT_PUBLIC_GA_ID`
- New `RateLimitEvent` table (run `npx prisma migrate deploy`)
- The public URL is no longer hardcoded: it comes from `NEXT_PUBLIC_SITE_URL` or `AUTH_URL`. `robots.txt` and `sitemap.xml` are generated from it
- The email sender is configurable with `EMAIL_FROM`
- Footer credits with links to the GitHub repository and Color Vivo
- Legal notice, privacy, terms and cookie pages rewritten as generic templates filled in with `LEGAL_*` variables; they list only the providers the instance actually uses
- Production `Dockerfile` ready for Easypanel, Coolify or Dokploy: standalone build, non-root user, migrations applied on start (`RUN_MIGRATIONS=false` to skip). The development image is now `Dockerfile.dev`
- The database client is created lazily, so the app builds without a database
- Lint passes with the new React Compiler rules; generated code is excluded
- New optional variables: `ENABLE_DEV_LOGIN`, `MAGIC_LINK_DAILY_LIMIT`, `TEST_EMAIL_GLOBAL_DAILY_LIMIT`, `TRUSTED_IP_HEADER`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_SITE_URL`, `EMAIL_FROM`

### Removed
- Unused server-side code compiler and the legacy `saveTemplate` action
- Internal planning, design and hosting documents

### Project
- Licensed under AGPL-3.0
- New README in English and Spanish, `SECURITY.md` and `CONTRIBUTING.md`

## [0.1.0] — 2026-03-27 (Beta)

### Visual Editor
- **30 block types**: Text, Heading, Link, List, Quote, Markdown, Code, Image, Button, Video, Card, Hero, Columns, Container, Table, Spacer, Divider, Header, Footer, Social, Menu, Signature, Countdown, Rating, Progress, Badge, Accordion, Map, Raw HTML, Preview
- **Header block**: 12 layout presets (Logo Centered, Logo+Nav, Banner, Minimal Text, Logo+CTA, Two Row, Logo+Social, Full Image Banner, Gradient Hero, Left Aligned, Dark, Split)
- **Footer block**: 10 layout presets (Minimal, Links Row, Social Links, Full Contact, Two Column, Newsletter, Dark, Centered Logo, App Badges, Three Column)
- **Table block**: Synced columns with add/remove, per-column widths (%, px, auto), striped rows, header colors
- **Drag & drop**: Sidebar to canvas, sidebar to columns, reorder root and within columns, cross-column moves, root to column and back
- **Drag overlay**: Visual chip follows cursor showing block type
- **Drop indicator**: Orange line with dots shows insertion point
- **Drop safety**: Only inserts when cursor is inside the editor canvas
- **Inline editing**: Double-click to edit text, heading, button, link — works in root and inside columns
- **Block toolbar**: Drag handle, duplicate, delete on selection — compact version for column children
- **Properties panel**: Collapsible with resize handle, breadcrumb for nested blocks
- **Unit selector**: px/% dropdown on all dimension fields (Image, Button, Spacer, etc.)
- **Image block**: Supports px, %, and auto dimensions
- **Undo/redo**: Cmd+Z / Cmd+Shift+Z with 30-level history

### Code Views
- **5 tabs**: Visual, Preview, React JSX, HTML, Plain Text
- **Preview tab**: Live iframe rendering of compiled HTML with auto-resize
- **CodeMirror 6**: Replaced Monaco Editor (~2MB to ~200KB bundle)
- **HTML pretty-print**: Indented output instead of minified
- **Plain text**: Email-optimized format with heading underlines, button labels, HR separators
- **Scroll**: All code views properly scrollable

### Template Gallery
- **27 templates**: 17 original + 10 adapted from react-email (Stripe, Koala, Linear, Notion, Dropbox, Vercel, GitHub, Apple, Stack Overflow, Yelp)
- **Real brand logos**: Downloaded and optimized from react-email demo assets
- **Pagination**: 9 per page with preserved filters
- **Search + category filter**: Full-text search across name, description, tags
- **Clone to account**: One-click clone from gallery to your templates
- **Auto-resize preview**: iframe adapts to email content height

### Brand Kit
- **CRUD**: Create, edit, delete brand kits with colors, logo URL, font, footer HTML
- **20 presets**: Startup Modern, Developer Dark, SaaS Purple, Corporate Blue, Finance Slate, Consulting Gray, Warm Commerce, Fashion Noir, Fresh Market, Nature Green, Ocean Teal, Desert Sand, Bold Pink, Electric Lime, Sunset Gradient, Minimal Mono, Luxury Gold, Paper White, Candy Pop, Sky Blue
- **29 fonts**: System safe fonts + Google Fonts (Inter, Poppins, Montserrat, Playfair Display, Cormorant Garamond, JetBrains Mono, etc.)
- **Live application**: Changing brand kit updates ALL blocks in the template (text colors, button colors, font family)
- **Editor selector**: Dropdown with color swatches in the editor header

### Templates Management
- **Delete with confirmation**: Two-click delete (trash icon + "Delete?" confirm)
- **Duplicate name validation**: Prevents creating templates with same name
- **6 template limit**: Free plan allows 6 templates
- **Last edited date**: Shown on template cards

### Export
- **Download HTML**: Pretty-printed, production-ready
- **Download Plain Text**: Email-optimized format
- **Send test email**: Via SMTP, Resend, or console log
- **Branding**: "Powered by MailCraft.love" badge + HTML comment in all exports
- **Fix**: Internal compile API uses correct Docker port

### Authentication
- **Magic link**: Via SMTP (Nodemailer), Resend API, or console (dev)
- **OAuth**: Google and GitHub (when env vars configured)
- **Dev login**: Instant login in development mode
- **Rate limiting**: 3 magic links per email per 5 minutes (in memory)
- **Branded email**: Custom HTML template for magic link emails
- **Route protection**: Middleware-based, JWT sessions

### Email System
- **Unified module**: Priority chain SMTP > Resend > console
- **Nodemailer**: Supports any SMTP server (Gmail, self-hosted, etc.)
- **Zero cost**: Works with free SMTP, no paid service required

### Pages
- **Landing** (`/`): Hero, features grid, how it works, template previews, CTA
- **Dashboard** (`/dashboard`): Welcome message, 4 stat cards, recent templates, quick actions
- **Settings** (`/settings`): Edit name, view email/plan/member since
- **Privacy** (`/privacy`): Placeholder legal text for beta
- **Terms** (`/terms`): Placeholder legal text for beta

### Infrastructure
- **Logo**: "MailCraft.love" with accent color in sidebar, landing, footer
- **Docker Compose**: PostgreSQL 16 + Next.js app, fully functional
- **Dockerfile**: Fixed for nodemailer peer deps
