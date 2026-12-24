FROM node:26.13.1-trixie-slim AS base

WORKDIR /workspace
RUN npm install --global pnpm@12.30.1

FROM base AS deps
COPY . .
RUN pnpm install --frozen-lockfile

FROM deps AS builder
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_APP_NAME
ARG NEXT_PUBLIC_CHAT_V2_DEBUG
ARG NEXT_PUBLIC_ENABLE_LOGGING
ARG NEXT_PUBLIC_LOG_LEVEL
ARG NEXT_PUBLIC_LOG_PREFIX
ARG NEXT_PUBLIC_LOG_STRING_OUTPUT
ARG NEXT_PUBLIC_PROJECT_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_SUPABASE_URL
ENV NODE_ENV=production
RUN pnpm build:devstudio

FROM node:26.13.1-trixie-slim AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3001 \
    HOSTNAME=0.0.0.0
WORKDIR /workspace
COPY --from=builder --chown=node:node /workspace/apps/devstudio/.next/standalone ./
COPY --from=builder --chown=node:node /workspace/apps/devstudio/.next/static ./apps/devstudio/.next/static
COPY --from=builder --chown=node:node /workspace/apps/devstudio/public ./apps/devstudio/public
WORKDIR /workspace/apps/devstudio
USER node
EXPOSE 3001
CMD ["node", "server.js"]
