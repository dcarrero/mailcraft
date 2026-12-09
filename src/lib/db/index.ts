import { PrismaClient } from "@/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  // Prisma 7: if using prisma+postgres protocol (Prisma Postgres / Accelerate)
  if (connectionString.startsWith("prisma+postgres")) {
    return new PrismaClient({
      accelerateUrl: connectionString,
    });
  }

  // Standard PostgreSQL: use driver adapter
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    // Cached on globalThis: one client per process (and across dev reloads)
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

/**
 * Lazily created client: importing this module never needs DATABASE_URL,
 * so `next build` works without a database (e.g. in Docker builds).
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
