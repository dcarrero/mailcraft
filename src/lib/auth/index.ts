import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db";
import { authConfig } from "./config";

const USER_RECHECK_MS = 5 * 60 * 1000;

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  callbacks: {
    async signIn({ user, account }) {
      // Dev-login: ensure user exists in DB
      if (account?.provider === "dev-login" && user.email) {
        const existing = await prisma.user.findUnique({
          where: { email: user.email },
        });
        if (!existing) {
          const created = await prisma.user.create({
            data: {
              email: user.email,
              name: user.name ?? user.email.split("@")[0],
              emailVerified: new Date(),
            },
          });
          user.id = created.id;
        } else {
          user.id = existing.id;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.checkedAt = Date.now();
        return token;
      }
      // JWT sessions cannot be revoked server-side: re-check every few
      // minutes that the account still exists and was not deleted.
      const checkedAt = typeof token.checkedAt === "number" ? token.checkedAt : 0;
      if (token.id && Date.now() - checkedAt > USER_RECHECK_MS) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          select: { deletedAt: true },
        });
        if (!dbUser || dbUser.deletedAt) return null;
        token.checkedAt = Date.now();
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
