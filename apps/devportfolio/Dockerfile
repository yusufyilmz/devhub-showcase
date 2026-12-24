FROM node:26.13.1-trixie-slim AS base

WORKDIR /workspace
RUN npm install --global pnpm@12.30.1

FROM base AS deps
COPY . .
RUN pnpm install --frozen-lockfile

FROM deps AS builder
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_SUPABASE_URL
ENV NODE_ENV=production
RUN pnpm build:devportfolio

FROM node:26.13.1-trixie-slim AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3002 \
    HOSTNAME=0.0.0.0
WORKDIR /workspace
COPY --from=builder --chown=node:node /workspace/apps/devportfolio/.next/standalone ./
COPY --from=builder --chown=node:node /workspace/apps/devportfolio/.next/static ./apps/devportfolio/.next/static
COPY --from=builder --chown=node:node /workspace/apps/devportfolio/public ./apps/devportfolio/public
WORKDIR /workspace/apps/devportfolio
USER node
EXPOSE 3002
CMD ["node", "server.js"]
