# <img src="public-packages/ui/src/assets/studio/studio-icon.svg" width="32" height="32" alt=""> MyStudio

MyStudio is a turborepo application for building websites, portfolios and PDF CVs in one private workspace. Arrange pages and sections in **PageForge**, then review and publish from **Studio**. Saving your next edit leaves the live version untouched.

[**Live app**](https://mystudio.vercel.app/) · [Storybook](https://yusufyilmz.github.io/mystudio/) · [PageForge](#building-a-site-with-pageforge) · [Architecture](#architecture) · [npm packages](#shared-packages) · [Local setup](#start-locally) · [Commands](#everyday-commands) · [Docs](#documentation)

[MyDevPortfolio](apps/devportfolio/README.md) is a separate portfolio and CV editor on port 3002. Run `pnpm dev:both` to use it alongside Studio on port 3001. Studio keeps the public URLs and original editor.
MyDevStudio is a Next.js application for building websites, portfolios and PDF CVs in one private workspace. It is the flagship product within **MyStudio**, an expanding monorepo of connected applications for website creation, productivity and personal wellbeing.

MyStudio brings independent products together with a shared design system, services and engineering tooling. Each application can evolve independently while benefiting from reusable foundations.

[**MyDevStudio live app**](https://mydevstudio.vercel.app/) · [Storybook](https://yusufyilmz.github.io/mystudio/) · [Products](#products-and-roadmap) · [PageForge](#building-a-site-with-pageforge) · [Architecture](#architecture) · [npm packages](#shared-packages) · [Local setup](#start-locally) · [Commands](#everyday-commands) · [Docs](#documentation)


Fitness, assistant, calendar and board capabilities already have a place within MyDevStudio. The roadmap explores how some of these capabilities could evolve into dedicated products; it does not represent standalone apps that are available today.

Run `pnpm dev:both` to use MyDevPortfolio on port 3002 alongside MyDevStudio on port 3001. Studio keeps the public URLs and original editor.

The current workspace contains the product applications and shared tooling:

```text
mystudio/
├── apps/
  | [MyDevStudio](apps/my-dev-studio/README.md) | Existing app | Website builder and publishing workspace powered by PageForge. |
  | [MyDevPortfolio](apps/mydevportfolio/README.md) | Existing app | Dedicated portfolio and PDF CV editor. MyPortfolio is a potential future name. |
  | MyFitnessStudio | Planned standalone app | Workout planning, fitness tracking and personal progress. |
  | MyAssistant | Future idea | An AI assistant for personal productivity and everyday workflows. |
  | MyCalendar | Future idea | Calendar, scheduling and task planning. |
  | MyBoard | Future idea | Visual task and project management. | 
├── packages/
├── public-packages/
├── docs/
└── scripts/
```

## MyDevStudio

Arrange pages and sections in **PageForge**, then review and publish from **Studio**. Saving your next edit leaves the live version untouched.

## What it does

Open [Maya Chen’s sample portfolio](https://mystudio.vercel.app/portfolios/examples/maya-chen) and choose **Download CV**. The cards on the website and the entries in the PDF come from the same fictional profile. Owners can include a project on the website, leave it off the CV and prepare a private version for a specific job. Publishing updates both visitor-facing outputs together.

```mermaid
flowchart TD
    Profile["Saved profile"] --> Review["Review both previews"]
    Profile --> Tailor["Tailor for a job"]
    Review -->|Publish| Site["Portfolio website"]
    Review -->|Publish| CV["Published PDF CV"]
    Tailor -->|Save privately| Private["Job-specific CV"]
```

| In Studio | What you can do |
| --- | --- |
| [Portfolio editor](docs/dev-studio/editor-workflow.md) | Start from scratch or review a [CV import](docs/dev-studio/cv-import.md). Arrange projects, experience, media and [reusable sections](docs/dev-studio/section-templates.md). Recover drafts and revisit saved revisions. |
| [Website and CV](docs/features.md#layout-appearance-and-language) | Choose a theme, layout and accent. Set contact visibility and language independently for each output. Website and PDF labels support English, Spanish and Turkish. Choose an editorial CV or a single-column format for applicant tracking systems. |
| [Publishing](docs/dev-studio/publication.md) | Share publicly, by unlisted link or behind a password. Schedule public or unlisted releases. Keep old username links working after a rename. |
| [Job Hunter](docs/testing/manual-testing.md#job-hunter) | Save searches, review [forwarded alerts](docs/testing/manual-testing.md#linkedin-job-alerts), tailor [private CVs](docs/dev-studio/private-cv-versions.md) and cover letters, and track applications. Apply on the employer’s site. |
| [Assistant and companion](docs/testing/manual-testing.md#agent-companion) | Follow the feature guide and review job alerts. Pro owners can [review AI edits](docs/dev-studio/private-ai-editor.md) before saving and enable [visitor chat](docs/dev-studio/premium-portfolio-chat.md) grounded in published content. |
| [Calendar](docs/testing/manual-testing.md#my-calendar) and [Fitness](docs/dev-studio/fitness-reminders.md) | Manage tasks, see connected Google events, plan workouts and meals, and opt into device reminders. These tools stay private. |
| [Administration](docs/dev-studio/managed-portfolios.md) | Create and transfer managed portfolios to verified recipients. Administrators can also manage boards, cards and comments through [Trello](packages/trello/README.md). |

The homepage and examples work without credentials. Supabase stores account data. CV extraction and AI chat require OpenAI and Redis. Forwarded job alerts need an inbound email relay. [Stripe billing](docs/dev-studio/stripe-billing.md) runs in test mode. See [feature availability](docs/features.md#availability) for the full list.

## Building a site with PageForge

Try [Olive Kitchen in Storybook](https://yusufyilmz.github.io/mystudio/?path=/story/pageforge-start-here--start-here) without an account. Follow a restaurant site from the page list down to a single menu item.

1. **Site Builder** — Start with a blank site or a template. Add Home and Menu, choose the homepage, arrange the navigation and set a theme.
2. **Page Builder** — Place a full-width hero above two columns. Move sections by dragging or using the keyboard, undo a change and check the phone layout.
3. **Section Builder** — Edit text, cards and media. Override a setting on one block or reset it to inherit the site design. Choose **Done** to return to the page, then **Save design** to keep the draft.

> **To save a site in Studio**, [set up local sign-in and migrations](#local-database-commands), set `PAGEFORGE_BUILDER=true` in the app environment, restart the server and open [Sites](http://localhost:3001/studio/sites). The [rollout guide](packages/pageforge/README.md#what-is-connected-today) distinguishes local coverage from hosted availability.

### What visitors see

Suppose Olive Kitchen changes its lunch menu on Friday. The owner can preview the new menu while visitors still see Thursday’s release.

```mermaid
sequenceDiagram
    participant Owner
    participant Studio
    participant Site as Published site
    participant Visitor
    Owner->>Studio: Save Friday's menu
    Studio-->>Owner: Preview the private draft
    Visitor->>Site: Open /olive-kitchen/menu
    Site-->>Visitor: Thursday's menu
    Owner->>Studio: Publish the reviewed draft
    alt Review still valid
        Studio->>Site: Activate Friday's release
        Visitor->>Site: Open the menu again
        Site-->>Visitor: Friday's menu
    else Draft changed after review
        Studio-->>Owner: Review again
        Note over Site,Visitor: Thursday's menu stays live
    end
```

The editor uses stable IDs at `/studio/sites/{siteId}/pages/{pageId}`. Visitors open `/{handle}` or `/{handle}/{slug}`. Publication checks the owner, revisions, address, homepage and image approvals. Owners can restore an eligible release or withdraw the site while keeping the draft.

[Follow a design save](packages/pageforge/README.md#follow-a-design-save) · [Review the release rules](docs/reference/pageforge-release-boundaries.md) · [Read the browser tests](apps/devstudio/uitests/e2e/studio/pageforge/blank-site.spec.ts)

### Reusing content and designs

- **Sections** — The [migration inventory](packages/pageforge/docs/section-builder-inventory.md) records 189 editable examples covering 79 section families. Some use fictional data. [Shop and event sections](packages/pageforge/docs/section-support.md) link out for checkout or registration.
- **Collections** — Bind several pages to the same [posts, products or properties](docs/testing/manual-testing.md#pageforge-collections). A page can show a summary while a detail route displays the full entry.
- **Site transfers** — [Export a layout](docs/features.md#templates-and-importexport) alone or include content, images and unpublished entries. Importing creates a private copy with new IDs. Images need fresh approval before publication.

## Architecture

The [pnpm workspace](pnpm-workspace.yaml) uses Turborepo, TypeScript, React and Tailwind CSS. One [Next.js App Router application](apps/devstudio/src/app) serves three kinds of pages.

- **Platform** — English and Turkish homepages at `/` and `/tr`, examples and sign-in.
- **Studio** — The signed-in workspace at `/studio`, the portfolio editor at `/{username}/edit` and tools such as `/studio/jobs` and `/studio/fitness`.
- **Site** — Released pages, published profiles and their PDFs at `/{username}/cv.pdf`.

The arrows show selected workspace dependencies. Storybook can render the same editors and controls as Studio using sample data.

```mermaid
flowchart TD
    App["MyStudio app"] --> Editor["PageForge editors"]
    Storybook["Storybook"] --> Editor
    Storybook --> UI["Shared UI"]
    Editor --> UI
    App --> Assistant["Assistant and PDF rendering"]
    App --> Lib["Domain services"]
    Assistant --> Lib
    Lib --> Services["Shared services"]
```

| Where to work | Responsibility |
| --- | --- |
| [Studio app](apps/devstudio/README.md) and [Supabase](apps/devstudio/supabase) | Routes, Server Actions, session handling, migrations and row-level security policies. |
| [PageForge](packages/pageforge/README.md) and [Storybook](apps/storybook-app/README.md) | Editors, document previews and interactive examples. The owner preview and published site share a page renderer. |
| [Domain services](packages/lib/CATALOG.md) and [Assistant](packages/assistant/README.md) | Ownership checks, revision handling and persistence. The assistant prepares proposals and renders PDFs. |
| [Types](packages/types/README.md), [config](packages/config/README.md) and [runtime](packages/runtime/CATALOG.md) | Document schemas, environment validation, translations, browser hooks and stores. |
| [Test tooling](public-packages/devtools/vitest/README.md) and [browser journeys](apps/devstudio/uitests/e2e) | Fictional accounts, provider mocks, shared fixtures and Playwright scenarios. |

The server verifies the session and checks access to each private resource. Supabase enforces row-level security in PostgreSQL. A missing or private username never falls back to another person’s portfolio. See [request and data flows](docs/architecture.md) and the [workspace map](packages/README.md).

### Shared packages

The root, `apps/` and `packages/` are private. `public-packages/` contains the three public npm packages. Run `pnpm build:public` to compile them and `pnpm check:boundaries` to check that none depends on a private workspace. Local imports use source files. The npm packages expose JavaScript and type declarations from `dist/`. apps/storybook-app/README.md

| npm | What ships | Start here |
| --- | --- | --- |
| [`@mystudio/ui`](https://www.npmjs.com/package/@mystudio/ui) | React components, layout and section primitives, theme tokens, motion and effects. | [Next.js setup](public-packages/ui/docs/npm.md) · [Component index](public-packages/ui/CATALOG.md#component-index) |
| [`@mystudio/services`](https://www.npmjs.com/package/@mystudio/services) | Authentication, billing, caching, rate limits, HTTP helpers and notifications. | [Entry points and optional providers](public-packages/services/README.md) |
| [`@mystudio/devtools`](https://www.npmjs.com/package/@mystudio/devtools) | Workspace lookup, catalog and instruction generators, checks and reusable presets. | [CLI setup](public-packages/devtools/docs/npm.md) · [Commands](public-packages/devtools/README.md) |

The [design system](DESIGN.md) pairs [theme tokens](public-packages/ui/docs/styling.md) with [Storybook states and Figma Code Connect mappings](public-packages/ui/docs/storybook.md). In Storybook, switch brands, color modes, density and motion to compare the same component across themes.

## Start locally

Use the Node version in [`.nvmrc`](.nvmrc) and install the pnpm version from `packageManager` in [`package.json`](package.json). The example uses nvm to select Node.

```sh
git clone https://github.com/yusufyilmz/mystudio.git
cd mystudio
nvm install
pnpm install --frozen-lockfile
```

For the public demo, run these two commands. For local sign-in, go straight to [Local database commands](#local-database-commands) instead.

```sh
pnpm dev:setup
pnpm dev:devstudio
```

Open [the homepage](http://localhost:3001/) or [the sample portfolio](http://localhost:3001/portfolios/examples/maya-chen). In another terminal, run `pnpm storybook` for [local Storybook](http://localhost:6006/).

### Local database commands

Install Docker and the Supabase CLI. From the repository root, start the local stack and apply migrations before generating the app environment.

```sh
pnpm supabase:setup
pnpm dev:setup --supabase
```

Setup reads the local URL and public key. It does not create an account. Follow [local login without Google OAuth](docs/dev-studio/google-login.md#local-testing-without-google-oauth) to create a confirmed test user, or [configure Google sign-in](docs/dev-studio/google-login.md). Run `pnpm dev:devstudio` and open [Studio](http://localhost:3001/studio).

| Task | Root command |
| --- | --- |
| Start, inspect or stop the local stack | `pnpm supabase:start` · `pnpm supabase:status` · `pnpm supabase:stop` |
| Open the database dashboard | Stop the default stack, then run `pnpm supabase:start:full` and open [Supabase Studio](http://127.0.0.1:54323). |
| Apply a new local migration and refresh database types | `pnpm supabase:migrate` then `pnpm supabase:typegen` |

### Application environment

`pnpm dev:setup` creates `apps/devstudio/.env.development.local` from [development defaults](.env.development) **only if the file is missing**. If you started with the public demo, use `pnpm supabase:status` to fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in that file. Restart the dev server after edits.

Use [the environment example](.env.example) and [configuration guide](docs/conventions.md#environment-configuration) for optional services. Keep credentials out of Git and server secrets out of `NEXT_PUBLIC_*` variables.

## Everyday commands

Run commands from the repository root. Start with [focused tests](docs/testing.md#focused-runs) for the part you changed. Install Gitleaks for `pnpm check`, `pnpm verify` and `pnpm verify:full`.

| Goal | Command |
| --- | --- |
| Look up a component and its usage | `pnpm --silent lookup Button --package @mystudio/ui --limit 1` |
| Check Markdown and local links | `pnpm check:docs` and `pnpm check:links` |
| Check lint, complexity and package exports | `pnpm check:quick` |
| Run Vitest or test a Storybook file | `pnpm test:unit` or `pnpm test:storybook <story-file>` |
| Run Studio browser journeys | Follow the [Playwright setup](docs/testing.md#focused-runs), then `pnpm test:e2e` |
| Check staged files or verify affected workspaces | `pnpm check` or `pnpm verify` |
| Build the app or Storybook | `pnpm build:devstudio` or `pnpm build:storybook` |
| Run full checks, tests, builds and maintenance audits | `pnpm verify:full` |
| Record a package change and preview pending versions | `pnpm changeset`, then `pnpm changeset:status` |
| Check that every changed public package has a [changeset](docs/deployments.md#npm-package-checks) | `pnpm verify:changeset` |
| Test the three npm archives in disposable projects | `pnpm test:publish` |

### Repository health

`pnpm check:health` writes an advisory summary to `reports/health/latest.md` and detailed findings to `reports/health/latest.json`. Each run replaces both files. A skipped build check means no build was available. Collection or write failures return a nonzero exit code. Use `pnpm check:health --list` to see the configured checks.

### CV generation

Run `pnpm cv:generate` to choose a public profile and output path, or use `pnpm cv:generate --args output/my-cv.pdf main` for the main profile. The [generator](public-packages/devtools/mystudio/generators/cv.ts) uses the [PDF template](packages/assistant/templates/cv.json.hbs) and refuses to overwrite an existing file. Download private versions from Studio.

## CI and deployment

- **Application** · [Verify](.github/workflows/ci.yml) requires unit tests and both the production and Storybook builds. Quality and secret scans report separately. Eligible changes on `main` can deploy to Vercel. [Storybook](.github/workflows/deploy-storybook.yml) publishes separately to GitHub Pages.
- **Browser tests** · The automatic Studio browser job is disabled in CI. Run the affected journeys locally or dispatch the [Playwright workflow](.github/workflows/e2e.yml). Fixture results cover the app flow. Live providers and hosted database policies need separate checks.
- **npm** · Run `pnpm changeset` for changes to published packages. After merge, [release CI](.github/workflows/publish.yml) opens or updates a release PR with independent versions and changelogs. Merging that PR publishes only the selected, tested archives. See [release and retry instructions](docs/deployments.md#npm-package-checks).

## Documentation

Use the [documentation index](docs/README.md) to find a guide, the [manual checklists](docs/testing/manual-testing.md#contents) to reproduce a workflow and the [evidence records](docs/evidence/README.md) for dated results.

### Keeping this README current

- Update [feature availability](docs/features.md) and [deployment instructions](docs/deployments.md) in their own guides. Link to them here when a new workflow needs an entry point.
- To refresh the section counts, run `node packages/pageforge/docs/section-builder-inventory.mjs` in a checkout with full Git history. Use `catalog` for the example count and add the two `families` counts.
- After editing package exports or source guides, [regenerate catalogs](public-packages/devtools/README.md#generate-catalogs-for-every-workspace-package) with `pnpm generate:catalogs`.
- The first sentence of this README supplies the overview in [AGENTS.md](AGENTS.md). If it changes, run `pnpm generate:agents-md` and review the diff. Check both documents with `pnpm check:docs` and `pnpm check:links`.

[Contributing](CONTRIBUTING.md) · [Engineering conventions](docs/conventions.md) · [Testing](docs/testing.md) · [Observability](docs/observability.md) · [Security](SECURITY.md)

## License

[MIT](LICENSE) © Yusuf Yılmaz
