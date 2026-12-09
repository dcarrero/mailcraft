# Contributing to MailCraft

Thanks for your interest in improving MailCraft. Bug reports, ideas and pull requests are welcome.

## Before you start

- For bugs and feature ideas, open an issue first so we can agree on the approach.
- For security problems, follow [SECURITY.md](SECURITY.md) instead of opening an issue.
- By contributing, you agree that your contribution is licensed under the [AGPL-3.0](LICENSE), like the rest of the project.

## Local setup

```bash
npm install
cp .env.example .env          # set DATABASE_URL and AUTH_SECRET
echo 'ENABLE_DEV_LOGIN="true"' >> .env
npx prisma migrate deploy
npm run dev
```

Or run everything with `docker compose up --build` (app on port 8201).

## Before opening a pull request

```bash
npm run lint
npm run test
npm run build
```

All three must pass. Add tests for new behaviour, especially anything that touches rendering, authentication or server actions.

### End-to-end tests

The Playwright tests in `e2e/` drive the production build in Chromium: creating and editing templates, the keyboard, the preview, export, the gallery and the mobile menu. They need a **disposable** PostgreSQL database, because they create a test user and templates in it:

```bash
export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/mailcraft_e2e
node scripts/migrate.mjs prisma/migrations
npm run build
npx playwright install chromium   # once
npm run test:e2e
```

CI runs them on every push and pull request.

## Translations

The interface is in English and Spanish. English text is the key: wrap visible text with `t("…")` (`useT()` in client components, `await getT()` on the server) and add the Spanish entry to the matching file in `src/lib/i18n/messages/es/`. Text defined in lists is marked with `msg("…")` and shown with `t(value)`. Use placeholders for values: `t("Updated {date}", { date })`. `npm run test` fails if a marked text has no Spanish entry, if placeholders differ or if an entry is no longer used. Long legal pages have one component per language instead.

## Conventions

- **Code, comments and UI text in English.**
- TypeScript everywhere. Use absolute imports with `@/`.
- Server Components by default; add `'use client'` only when needed.
- Mutations go through **Server Actions**. Every action must check the session, check that the record belongs to the user and validate its input with the Zod schemas in `src/lib/validation`.
- Components in PascalCase, utilities in camelCase.
- If you change `prisma/schema.prisma`, include the migration (`npx prisma migrate dev --name short_description`).

## Rendering rules

Template code must **never** be executed on the server. Server-side rendering goes through `src/lib/rendering/safe-jsx-renderer.tsx`, which interprets static JSX without running it. Do not add `eval`, `new Function`, `vm` or similar to server code. If a new block type needs new markup, extend `documentToJsx` and, if required, the allowed elements in the safe renderer, and add tests in `src/lib/rendering/__tests__/`.

## Commit messages

Short summary in the imperative (`Add countdown block presets`), with a body explaining the why when it is not obvious.
