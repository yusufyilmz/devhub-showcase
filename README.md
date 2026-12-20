# mydevstudio

DevHub Showcase contains the MyDevStudio Next.js app and a Storybook workspace for shared UI.

- **MyDevStudio** (`apps/my-dev-studio`) is a multiuser portfolio and CV platform: public pages, a private editing studio, reusable sections, PDF generation, and optional AI features. It is becoming a site platform: **PageForge** (site builder; Portfolio Builder is one use case) and a single **Studio** workspace are rolling out behind the `PAGEFORGE_BUILDER` flag. See [product direction](.agents/skills/repo-product-direction/references/product-model.md).

[MyDevStudio](https://mydevstudio.vercel.app) · [My Fitness Studio](https://myfitnessstudio.vercel.app) · [Yusuf's portfolio](https://yusufdevhub.vercel.app) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## What it does

- Guided portfolio setup with optional CV import, one screen per section, and separate website and CV previews before saving a private draft.
- Publication controls for public, unlisted, password-protected and scheduled sharing, plus saved revision history.
- A signed-in profile menu, synced Studio appearance and companion preferences, and a companion feature guide.
- A private Job Hunter workspace for saved searches, CV matches, tailored application drafts and status tracking. Forwarded LinkedIn job alerts require an inbound email relay.
- Public username pages, themes, layouts and independent portfolio/PDF language settings.
- Reusable section renderers and editors, media sections and saved section templates.
- PDF CVs generated from saved profile content, with Classic, Editorial, Compact and two ATS-friendly formats.
- Administrator-managed portfolios with controlled ownership transfer.
- PageForge (in rollout): private draft sites at `/studio/sites/{siteId}`, sections and templates, owner preview, explicit releases and published sites at `/{handle}`.
- English and Turkish interface at `/` and `/tr`, plus connected Studio tools (Assistant, Calendar, Trello boards).
- Saved public and owner AI knowledge inspection, optional CV extraction, and Pro visitor chat and private editing proposals. Pro checkout uses Stripe test mode.

My Fitness Studio, for a confirmed account:

- Plans, workouts, and task drill-down on Today, Week, and Tasks.
- A signed-out demo at `/preview`.
- Optional Fitness assistant drafts for plans, sets, task edits, and the weekly shopping list. Generating a draft does not change saved tasks until the owner reviews and saves it.
- Optional browser reminders. Delivery needs the documented web-push keys.

The bundled public content works without service credentials. Authentication, persistence, managed portfolios, fitness data, and AI integrations require their respective setup. See the [manual testing guide](docs/testing/manual-testing.md) for click-by-click checks; historical deployment notes are not proof of current production configuration.

## Start locally

Use Node `>= 26` and `pnpm@12.26.0`, as declared in [package.json](package.json). Install that pnpm version using your Node tooling before continuing.

```sh
git clone https://github.com/yusufyilmz/mydevstudio.git
cd mydevstudio
pnpm install --frozen-lockfile
pnpm dev:setup
pnpm --filter my-dev-studio dev
```

MyDevStudio serves <http://localhost:3001>. `pnpm dev:setup` copies the safe root [.env.development](.env.development) defaults to `apps/my-dev-studio/.env.development.local` only when that file does not exist. Repeating the command preserves it byte-for-byte. Next.js loads environment files from the app directory; it does not load root environment files. Exported shell variables, `.env.development.local`, `.env.local`, `.env.development`, then `.env` take precedence in that order during development. Restart the server after edits.

For optional integrations, consult [.env.example](.env.example) and add only the settings you need to the ignored app file. Never commit it. For local authentication, install Docker and the Supabase CLI, run `pnpm supabase:start` from the repository root, then run `pnpm dev:setup --supabase` before creating the app environment file. This reads only the running local stack's URL and public key; it does not start containers, reset data, link a hosted project or create users. If the file already exists, edit its local Supabase settings manually. See [local login setup](/docs/dev-studio/google-login.md#local-testing-without-google-oauth) and the [manual setup checks](docs/testing/manual-testing.md#local-development).

### Local database commands

Run database helpers from the repository root. MyDevStudio uses API/Postgres ports 54321/54322. Start and restart skip Supabase Studio and the image transformation service. Stop the project's stack before switching between startup modes.

| Action                  | Command                    |
| ----------------------- | -------------------------- |
| Start                   | `pnpm supabase:start`      |
| Start with all services | `pnpm supabase:start:full` |
| Status                  | `pnpm supabase:status`     |
| Apply local migrations  | `pnpm supabase:migrate`    |
| Stop                    | `pnpm supabase:stop`       |
| Restart                 | `pnpm supabase:restart`    |

Run `pnpm supabase:setup` to start the local stack if needed and apply local migrations. For the Supabase Studio dashboard, run `pnpm supabase:start:full` and then `pnpm supabase:studio`. After adding a migration, apply it and run `pnpm supabase:typegen` to update `packages/types/src/supabase/database.generated.ts` from the local database. Custom column types stay in `types.ts` beside it. Use `pnpm supabase:connect` separately to link a hosted project.

### Application environment

| Configuration | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Authentication and profile storage; anon key remains supported |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for links and metadata |
| `OPENAI_API_KEY`, `OPENAI_CHAT_MODEL`, `OPENAI_MODEL` | Portfolio chat and portfolio model configuration |
| `REDIS_URL`, `REDIS_TOKEN` | Required rate-limit storage for AI features |
| `OPENAI_CV_MODEL`, `CV_IMPORT_DAILY_LIMIT` | Optional CV extraction model and global import cap |
| `APPLICATION_NAME`, `LOG_LEVEL` | Existing Pino logging |

Use [.env.example](.env.example) for current defaults. Do not expose OpenAI, Redis, deployment or service-role credentials through `NEXT_PUBLIC_` variables.

## Everyday commands

[Development tools](shared/dev-tools/README.md) live in one package, `@mydevstudio/dev-tools`. Run `pnpm exec dev-tools check-boundaries` or `pnpm exec dev-tools check-unused --docs`. Each category has a Commander entry under `shared/dev-tools/checks/check-<name>.ts`. Edit the command groups in [turbo.json](turbo.json) and project settings in [repo-cli.json](repo-cli.json). Run `pnpm check --list`, `pnpm verify --list`, `pnpm verify:full --list` or `pnpm check:health --list` to see the configured tasks.

[Shared test tooling](packages/test/README.md) (`@internal/test`) provides fixtures, Storybook helpers, setup and framework mocks. See [tooling verification](docs/testing/manual-testing.md#shared-tooling).

Run these from the repository root.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start workspace development through Turborepo |
| `pnpm clean` | Remove build output such as `.next`, `dist` and `storybook-static` |
| `pnpm clean:artifacts` | Remove test results, coverage, reports and generated screenshots |
| `pnpm clean:cache` | Remove Next.js, Storybook, Vite, Vitest and local Turbo caches |
| `pnpm clean:all` | Remove all of the above. Stop running builds and dev servers first. Dependencies, tracked files, screenshot baselines and CV exports stay in place. Add `--dry-run` to any clean command to preview it. |
| `pnpm --filter my-dev-studio dev` | MyDevStudio on port 3001 |
| `pnpm check` | Before commit, check staged files and secrets without writing fixes |
| `pnpm check:quick` | While editing, run Biome, complexity and export checks across the repository |
| `pnpm check:health` | Write a [repository health report](#repository-health) with findings for review. |
| `pnpm verify:affected` | Quick checks, root and affected types, affected tests |
| `pnpm check:project` | Full static checks, including architecture and cycles, then root and workspace types |
| `pnpm verify` | Run static and security checks, then typecheck the root and affected workspaces and run affected tests |
| `pnpm verify:full` | Run static and security checks, all typechecks and tests, production and Storybook builds, then maintenance audits |
| `pnpm quality:audit` | Package lint, duplicates and dependency hygiene. The `pnpm audit:quality` alias still works. |
| `pnpm check:format` / `pnpm format` | Check / write formatting |
| `pnpm lint` / `pnpm lint:fix` | Check / fix lint issues |
| `pnpm test` / `pnpm test:watch` | Unit tests / watch mode |
| `pnpm test:coverage` | V8 coverage for the configured source subset |
| `pnpm build` | Full workspace production build |
| `pnpm build:studio` | MyDevStudio production build |
| `pnpm build:storybook` | Static Storybook build |
| `pnpm test:e2e` | MyDevStudio Playwright suite |
| `pnpm test:e2e:report` | Open the Studio browser test report |
| `pnpm storybook` | Storybook for shared UI on port 6006 |
| `pnpm cv:generate` | Generate a local PDF from a public profile |

See [testing](docs/testing.md) for browser prerequisites and coverage limitations. Package-specific aliases may differ from root commands; root `format:check`, `lint:check` and `assist:check` are not the documented entry points.

### Repository health

Run `pnpm check:health` from the root. Open `reports/health/latest.md` for the summary and `reports/health/latest.json` for the full list of scan findings. Each run replaces both local files. Findings are advisory. A missing build is marked skipped. A failure to collect or write the report exits nonzero. Individual checks and `pnpm verify` keep their own exit codes.

The report covers the checks in `//#health:tasks` and its nested groups in [turbo.json](turbo.json). Turbo shares one source scan across unused CSS, large files and TODOs. Rerun a flagged command for details. The existing `pnpm check:health` alias also works.

| Command | What to review |
| --- | --- |
| `pnpm check:css` | Custom classes and CSS variables without a literal reference. Check dynamic and external uses before removing anything. |
| `pnpm check:bundle-size` | Total uncompressed JS and CSS in the latest Studio production build. Growth above 10% since the previous measured build is flagged. Run `pnpm build:studio` to refresh the assets. |
| `pnpm check:i18n` | English and Turkish message keys, placeholders and formatting |
| `pnpm check:licenses` | Installed dependency licenses outside a short list of common permissive identifiers. Review these manually for compatibility. |
| `pnpm check:env` | Schema keys missing from the root and Studio examples or public runtime bindings. Local secret values are never read. |
| `pnpm check:file-size` | Source files over 500 lines |
| `pnpm check:todos` | Locations of TODO and FIXME comments |
| `pnpm check:accessibility` | Static Biome accessibility rules in apps and packages. Browser and keyboard testing remain separate. |

## Architecture

Next.js App Router and React run in a pnpm/Turborepo workspace. The app uses TypeScript, Biome and Tailwind CSS. External dependency versions live in [pnpm-workspace.yaml](pnpm-workspace.yaml). Internal packages use `@internal/*` and local dependencies use `workspace:*`.

Use [`@mydevstudio/ui`](shared/ui/README.md) for shared components and styles, [`@mydevstudio/services`](shared/services/README.md) for auth, billing, caching, rate limits and notifications, and [`@mydevstudio/dev-tools`](shared/dev-tools/README.md) for repository commands. The workspaces stay private. Run `pnpm test:publish` to validate the three archives locally. See [npm releases](docs/deployments.md#npm-package-checks) before changing the release version.

| Location | Responsibility |
| --- | --- |
| `apps/my-dev-studio` | Portfolio routes, server adapters, metadata, and composition |
| `apps/storybook-app` | Storybook for shared UI |
| `packages/config` | Environment validation, profile types, portfolio themes, section metadata, and page copy |
| `packages/config/src/i18n` | English and Turkish message catalogs and locale helpers |
| `packages/lib` | Shared database access, repositories, validation, and Fitness persistence |
| `shared/services` | Authentication, billing, Redis cache, fixed-window rate limiting and notifications |
| `shared/ui` | Controls, sections, layout, theme tokens, and global CSS |
| `packages/runtime` | Browser hooks and client stores, including appearance preferences |
| `@internal/lib/services/calendar` | Google Calendar integration |
| `packages/trello` | Trello board UI and client |
| `packages/assistant` | Studio, portfolio, and fitness assistant compositions, plus CV PDFs |
| `packages/utils` | Logging and generic utilities |
| `apps/my-dev-studio/supabase` | App-owned configuration and migration history |

MyDevStudio uses Supabase for authentication and persistence. Prisma is not used. Install, check and build commands do not apply migrations. The published main profile, when configured, supplies the original portfolio content and chat context; bundled content supplies the supported fallback. Named private or missing profiles must never fall back to another person's data. A Fitness account is the same signed-in user, with its own plans and tasks.

## Documentation

See [docs/README.md](docs/README.md) for the full index, including [guided setup](docs/testing/manual-testing.md#onboarding), [Job Hunter](docs/testing/manual-testing.md#job-hunter), and [LinkedIn alert forwarding](docs/testing/manual-testing.md#linkedin-job-alerts). Fitness guides start at [login compatibility](docs/testing/manual-testing.md#fitness-login), [workspaces](docs/testing/manual-testing.md#fitness-workspaces), [task plans](docs/testing/manual-testing.md#fitness-task-plans), and the [assistant](docs/testing/manual-testing.md#fitness-assistants).

### Hubs

| Guide | Read it for |
| --- | --- |
| [Studio features](docs/features.md) | MyDevStudio capabilities, flows and limitations |
| [Architecture](docs/architecture.md) | Package boundaries, data flow and trust boundaries |
| [Contributing](CONTRIBUTING.md) | Setup, development workflow and PR expectations |
| [Testing](docs/testing.md) | Verification commands, coverage and debugging |
| [Observability](docs/observability.md) | Free logging baseline, Sentry adoption plan and incident response |
| [Conventions](docs/conventions.md) | TypeScript, React, validation and dependency rules |
| [Agent instructions](AGENTS.md) | Working safely with coding agents |

### Features

| Guide | Read it for |
| --- | --- |
| [Personal workspaces](docs/dev-studio/multiuser-cvs.md), [Google login](docs/dev-studio/google-login.md) | Authentication and profile setup |
| [AI foundation](docs/dev-studio/portfolio-ai-foundation.md) | Public/owner knowledge, saved AI profile inspector and chat boundaries |
| [Managed portfolios](docs/dev-studio/managed-portfolios.md), [CV import](docs/dev-studio/cv-import.md) | Administration, transfer and extraction |
| [Section system](docs/dev-studio/section-system.md), [section templates](docs/dev-studio/section-templates.md) | Section editing and composition |
| [Premium access](docs/dev-studio/premium-access.md), [premium chat](docs/dev-studio/premium-portfolio-chat.md), [Stripe billing](docs/dev-studio/stripe-billing.md) | Entitlements, chat and test billing |
| [Fitness login](docs/testing/manual-testing.md#fitness-login), [workspaces](docs/testing/manual-testing.md#fitness-workspaces), [task plans](docs/testing/manual-testing.md#fitness-task-plans), [assistant](docs/testing/manual-testing.md#fitness-assistants) | Plans, demo, reminders, and reviewed drafts |

### Reference

| Guide | Read it for |
| --- | --- |
| [UI](shared/ui/README.md) | Installation, theme setup, labels and routes |
| [PageForge](packages/pageforge/README.md) | [Page layouts](packages/pageforge/README.md#arrange-sections-in-page-builder), [full-width heroes](packages/pageforge/README.md#build-a-full-width-hero), [Section Builder and the family inventory](packages/pageforge/README.md#section-builder-reference) |
| [Shared packages](docs/reference/shared-packages.md) | App integration and authentication |
| [Tailwind](shared/ui/docs/styling.md) | Shared CSS pipeline and theme tokens |
| [Portfolio table RLS review](docs/reference/portfolio-table-rls-review.md) | Historical security findings to revalidate |

## CV generation

Public CV endpoints generate PDFs from published data. Private downloads require the authenticated studio. Edit `packages/assistant/templates/cv.json.hbs` for template changes; profile values are data, never executable template code.

```sh
pnpm cv:generate
# Public profile ID; main selects the original portfolio:
pnpm cv:generate --args output/my-cv.pdf main
```

The generator does not overwrite existing output. See [personal workspaces](/docs/dev-studio/multiuser-cvs.md) for public/private behavior and deployment prerequisites.

## CI and deployment

[CI / CD](.github/workflows/ci.yml) requires unit tests and the combined production and Storybook build for `Verify`. Code quality and secret scanning report separately. The [PR health workflow](.github/workflows/pr-health.yml) updates one advisory comment with health and audit results for the latest checked commit. The [Studio browser workflow](.github/workflows/e2e.yml) has its own reports and runs without blocking verification.

The checked-in workflow can deploy MyDevStudio on eligible pushes to `main` after verification. See the [repository deployment guide](docs/deployments.md) for setup and release verification.

Require `Verify` before merging. If GitHub Actions is the intended sole release path, check the project's automatic Git deployment settings separately. A successful build does not confirm a deployment, migration or external provider setup.

## License

[MIT](LICENSE).
