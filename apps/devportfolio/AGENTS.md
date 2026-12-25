<!-- mystudio:agents.md:begin id=overview -->
<!-- Edit .agents/rules.yaml and source metadata, not the marked blocks. -->

# AGENTS.MD

## Project Overview

[devportfolio](package.json) — Use this Next.js app to edit a portfolio and prepare its PDF CV.

<!-- mystudio:agents.md:end id=overview -->

<!-- mystudio:agents.md:begin id=toolchains -->

## Languages and Toolchains

- Use Node.js `>=26` and `pnpm@12.30.1`.
- Playwright, Next.js, React, Storybook, TypeScript, Vitest.

<!-- mystudio:agents.md:end id=toolchains -->

<!-- mystudio:agents.md:begin id=session-start -->

## Session Start Protocol

1. Read the [app guide](README.md) and [route ownership](../../docs/reference/mydevportfolio.md) before editing this app.
2. Read the repository [AGENTS.md](../../AGENTS.md) for shared checks, the owner map and the [skill map](../../AGENTS.md#skill-map).

<!-- mystudio:agents.md:end id=session-start -->

<!-- mystudio:agents.md:begin id=quick-start -->

## Quick Start

Install dependencies with `pnpm install --frozen-lockfile`.

<!-- mystudio:agents.md:end id=quick-start -->

<!-- mystudio:agents.md:begin id=commands -->

## Daily Commands

- `pnpm build` — Build the project
- `pnpm dev` — Start development
- `pnpm lint` — Run the linter
- `pnpm test` — Run tests
- `pnpm typecheck` — Check types

<!-- mystudio:agents.md:end id=commands -->

<!-- mystudio:agents.md:begin id=hard-constraints -->

## Hard Constraints

Preserve unrelated changes and keep credentials out of source control and logs.

<!-- mystudio:agents.md:end id=hard-constraints -->

<!-- mystudio:agents.md:begin id=skill-map -->

## Skill Map

Use the repository [skill map](../../AGENTS.md#skill-map) to choose a skill for the task. Follow its linked skills in order.

<!-- mystudio:agents.md:end id=skill-map -->

<!-- mystudio:agents.md:begin id=conventions -->

## Conventions

### Placement

- Keep Next.js entry points and route-bound Server Actions in `apps/devportfolio/src/app`. Pass fetched data, navigation and actions into screens. Colocate tests.
- Group screens by domain under `src/components`, shared server actions under `src/actions`, server bindings and code used across domains under `src/lib`, and static content under `src/config`. Do not add a `src/features` folder.
- Keep client hooks in `src/hooks`, client stores in `src/stores`, providers in `src/providers`, global CSS in `src/styles` and pure helpers in `src/utils`.

### MyDevPortfolio Rules

- MyDevPortfolio runs on port 3002 and edits portfolios. Studio runs on port 3001 and keeps the public URLs and original editor. Read [route ownership](../../docs/reference/mydevportfolio.md) before changing a route.
- Use `MYDEVPORTFOLIO_ORIGIN` for authoring links and `MYSTUDIO_ORIGIN` for public and fallback links. See [origins](src/utils/origins.ts).
- Each app handles its own session. Register each approved callback URL independently. Sign-in uses `/login` and `/auth/callback`, logout uses `POST /logout`, and a successful sign-in goes to `/start`.
- Never include a session, draft, user ID, management grant or arbitrary return URL in an app link. The destination must authenticate the owner again.
- Editing at `/{username}/edit` compares the requested name with the signed-in owner's draft, and a mismatched name returns 404. Reject cross-origin mutations and compare the profile ID and saved revision on the server.
- The private PDF at `/api/cv` rechecks the account and requested profile against the saved draft. Keep its responses private and uncached.
- Studio owns the Supabase migrations. Add them under `apps/devstudio/supabase/migrations`.

<!-- mystudio:agents.md:end id=conventions -->

<!-- mystudio:agents.md:begin id=verification -->

## Verification Gates

Verify the changed behavior and report any checks you could not run.

### Browser Tests

Run `pnpm exec playwright install chromium`, `pnpm --filter devportfolio build:e2e` and `pnpm test:e2e:devportfolio`. CI runs this suite on pull requests that affect the app. Do not run it alongside Studio's browser suite, because both use port 3101.

<!-- mystudio:agents.md:end id=verification -->

<!-- mystudio:agents.md:begin id=topic-docs -->

## Topic Docs and When to Read

Check the nearest README for setup and usage.

<!-- mystudio:agents.md:end id=topic-docs -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
