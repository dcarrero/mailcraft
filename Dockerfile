# Production image. Used by Easypanel, Coolify, Dokploy or plain Docker.
# Runs database migrations on start, then the Next.js standalone server.

FROM node:22-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1

# ─── Dependencies ───
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ─── Build ───
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* values are inlined at build time
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_GA_ID
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID
RUN npx prisma generate && npm run build

# ─── Migration tooling (Prisma CLI only, isolated from the app) ───
FROM base AS migrator
WORKDIR /migrate
COPY package.json ./package.json
RUN PRISMA_VERSION=$(node -p "require('./package.json').dependencies.prisma.replace(/^[^0-9]*/, '')") \
 && echo '{"name":"migrate","private":true,"type":"module"}' > package.json \
 && npm install --omit=dev --no-audit --no-fund "prisma@$PRISMA_VERSION" dotenv
COPY prisma ./prisma
COPY prisma.config.ts ./prisma.config.ts

# ─── Runtime ───
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=migrator --chown=nextjs:nodejs /migrate /migrate
COPY --chown=nextjs:nodejs docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

USER nextjs
EXPOSE 3000

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["node", "server.js"]
