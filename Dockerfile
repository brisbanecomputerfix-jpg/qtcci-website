FROM node:22-alpine AS base
WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat openssl
COPY package.json package-lock.json* ./
RUN npm ci

FROM base AS builder
RUN apk add --no-cache libc6-compat openssl
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# For PostgreSQL production builds on Coolify, swap schema.postgres.prisma into place:
ARG USE_POSTGRES=false
RUN if [ "$USE_POSTGRES" = "true" ]; then cp prisma/schema.postgres.prisma prisma/schema.prisma; fi
RUN npx prisma generate
RUN npx tsc prisma/seed.ts --module commonjs --target es2022 --moduleResolution node --esModuleInterop --skipLibCheck --outDir prisma-dist
RUN if [ "$USE_POSTGRES" != "true" ]; then \
      DATABASE_URL="file:/app/prisma/dev.db" npx prisma db push && \
      DATABASE_URL="file:/app/prisma/dev.db" npx tsx prisma/seed.ts; \
    fi
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOME=/tmp
ENV DATABASE_URL="file:/app/prisma/dev.db"
RUN apk add --no-cache libc6-compat openssl

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/prisma-dist ./prisma-dist
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/prisma ./node_modules/prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder --chown=nextjs:nodejs /app/docker-entrypoint.sh ./docker-entrypoint.sh
RUN sed -i 's/\r$//' /app/docker-entrypoint.sh && chmod +x /app/docker-entrypoint.sh

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["/app/docker-entrypoint.sh"]
