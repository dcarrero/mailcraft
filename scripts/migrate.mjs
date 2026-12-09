// Applies pending Prisma migrations without the Prisma CLI (~250 MB).
//
// It reads and writes the same "_prisma_migrations" table, with the same
// checksums and the same advisory lock as `prisma migrate deploy`, so both
// can be used on one database. Each migration runs in a transaction.
//
// Usage: DATABASE_URL=... node migrate.mjs [migrations-dir]

import { createHash, randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

// In the Docker image pg comes from the app's own node_modules
const require = createRequire(process.env.MIGRATE_RESOLVE_FROM ?? import.meta.url);
const { Client } = require("pg");

// Prisma's lock id: two migrators never run at once
const PRISMA_LOCK_ID = 72707369;

const dir = path.resolve(process.argv[2] ?? "prisma/migrations");
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const client = new Client({ connectionString: url });

async function main() {
  await client.connect();
  await client.query("SELECT pg_advisory_lock($1)", [PRISMA_LOCK_ID]);
  try {
    await client.query(`CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
      "id" VARCHAR(36) PRIMARY KEY NOT NULL,
      "checksum" VARCHAR(64) NOT NULL,
      "finished_at" TIMESTAMPTZ,
      "migration_name" VARCHAR(255) NOT NULL,
      "logs" TEXT,
      "rolled_back_at" TIMESTAMPTZ,
      "started_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
      "applied_steps_count" INTEGER NOT NULL DEFAULT 0
    )`);

    const { rows } = await client.query(
      `SELECT migration_name, checksum, finished_at FROM "_prisma_migrations" WHERE rolled_back_at IS NULL`
    );
    const failed = rows.filter((r) => r.finished_at === null);
    if (failed.length > 0) {
      throw new Error(
        `Migration ${failed[0].migration_name} failed earlier. Fix the database, then mark it ` +
          `with "prisma migrate resolve" before starting again.`
      );
    }
    const applied = new Map(rows.map((r) => [r.migration_name, r.checksum]));

    const names = (await readdir(dir, { withFileTypes: true }))
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();

    let count = 0;
    for (const name of names) {
      const sql = await readFile(path.join(dir, name, "migration.sql"), "utf8");
      const checksum = createHash("sha256").update(sql).digest("hex");
      if (applied.has(name)) {
        if (applied.get(name) !== checksum) {
          console.warn(`Warning: ${name} was changed after it was applied`);
        }
        continue;
      }

      console.log(`Applying ${name}`);
      const id = randomUUID();
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query(
          `INSERT INTO "_prisma_migrations"
             (id, checksum, migration_name, started_at, finished_at, applied_steps_count)
           VALUES ($1, $2, $3, now(), now(), 1)`,
          [id, checksum, name]
        );
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK");
        throw new Error(`Migration ${name} failed: ${err.message}`);
      }
      count++;
    }
    console.log(count ? `${count} migration(s) applied` : "Database is up to date");
  } finally {
    await client.query("SELECT pg_advisory_unlock($1)", [PRISMA_LOCK_ID]).catch(() => {});
    await client.end();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
