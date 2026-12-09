import { mkdirSync, writeFileSync } from "node:fs";
import { encode } from "next-auth/jwt";
import pg from "pg";
import { AUTH_SECRET, BASE_URL } from "../playwright.config";

export const E2E_USER = { id: "e2e-user", email: "e2e@example.com", name: "E2E Tester" };

// Creates the test user (with a clean slate) and a signed-in session for it,
// so tests do not depend on email delivery.
export default async function globalSetup() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL must point to a disposable test database");

  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    await client.query(`DELETE FROM "Template" WHERE "userId" = $1`, [E2E_USER.id]);
    await client.query(`DELETE FROM "BrandKit" WHERE "userId" = $1`, [E2E_USER.id]);
    await client.query(
      `INSERT INTO "User" (id, email, name, plan, "createdAt", "updatedAt")
       VALUES ($1, $2, $3, 'PRO', now(), now())
       ON CONFLICT (id) DO UPDATE SET "deletedAt" = NULL, plan = 'PRO'`,
      [E2E_USER.id, E2E_USER.email, E2E_USER.name]
    );
  } finally {
    await client.end();
  }

  const now = Math.floor(Date.now() / 1000);
  const token = await encode({
    token: { sub: E2E_USER.id, id: E2E_USER.id, name: E2E_USER.name, email: E2E_USER.email, iat: now, exp: now + 3600, checkedAt: Date.now() },
    secret: AUTH_SECRET,
    salt: "authjs.session-token",
  });

  mkdirSync("e2e/.auth", { recursive: true });
  writeFileSync(
    "e2e/.auth/user.json",
    JSON.stringify({
      cookies: [{ name: "authjs.session-token", value: token, domain: new URL(BASE_URL).hostname, path: "/", expires: now + 3600, httpOnly: true, secure: false, sameSite: "Lax" }],
      origins: [],
    })
  );
}
