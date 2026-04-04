FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9 --activate
WORKDIR /app

# ── Install dependencies ──
FROM base AS deps
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/api/package.json apps/api/
COPY packages/kernel/common/package.json packages/kernel/common/
COPY packages/kernel/fastify/package.json packages/kernel/fastify/
COPY packages/kernel/health/package.json packages/kernel/health/
COPY packages/kernel/logger/package.json packages/kernel/logger/
COPY packages/types/package.json packages/types/
COPY packages/ui/package.json packages/ui/
COPY packages/eslint-config/package.json packages/eslint-config/
COPY packages/typescript-config/package.json packages/typescript-config/
RUN pnpm install --frozen-lockfile

# ── Build ──
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=deps /app/packages ./packages
COPY . .
RUN pnpm --filter @eace-learning/lib.types build
RUN pnpm --filter @eace-learning/lib.common build
RUN pnpm --filter @eace-learning/lib.fastify build
RUN pnpm --filter @eace-learning/lib.health build
RUN pnpm --filter @eace-learning/lib.logger build
RUN pnpm --filter api build

# ── Production ──
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/apps/api/dist ./dist
COPY --from=build /app/apps/api/node_modules ./node_modules
COPY --from=build /app/apps/api/package.json ./
COPY --from=build /app/apps/api/src/assets ./dist/assets

EXPOSE 8000
CMD ["node", "dist/main.js"]
