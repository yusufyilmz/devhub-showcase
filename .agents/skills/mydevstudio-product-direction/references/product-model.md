# Product model

Sources of truth, in order: the Notion ticket you are implementing, the [Product Requirements and Rollout Plan](https://app.notion.com/p/42b31f7bdb5681bfa0afc50523907a8a), the [V12 engineering handoff](https://app.notion.com/p/42c31f7bdb56814a8bf5c33f12a9e35d), then this summary. If they disagree, the ticket and PRD win; update this file.

## What we are building

**MyDevStudio** is the umbrella brand. It hosts three products:

| Product | What it is | Where it lives |
| --- | --- | --- |
| **PageForge** | Website builder for people, businesses and organizations. Blank pages, templates, custom layouts, sections and optional app pages. **Portfolio Builder** is a PageForge use case, not a separate product. | `/studio/sites/{siteId}` to edit, `/{handle}` to publish |
| **Studio** | The single signed-in workspace. Switch sites, edit drafts, preview, publish. Account settings and Billing sit in the account menu. | `/studio`, `/studio/account`, `/studio/billing` |
| **MyFitness** | Personal, private daily agenda: workouts, meals, reminders, installable PWA. Also offered as an optional Fitness app page. | `apps/my-fitness-app`, `/{handle}/fitness` |

Who it serves: a portfolio/CV owner, a business publishing its own site (restaurant, shop, services), an account managing several sites, and a person using daily tools (Fitness, Assistant, Calendar, Board). Signed-out visitors see published content only.

## Routes

| Route | Purpose |
| --- | --- |
| `/`, `/tr` | Marketing homepage in English and Turkish, with an explicit English / Türkçe switch |
| `/login` | Sign-in; resumes the creation flow the visitor started |
| `/portfolios/examples/{slug}` | Fictional published examples |
| `/studio` | Workspace home and site switcher |
| `/studio/sites/new` | First draft site and homepage, before a handle is claimed |
| `/studio/sites/{siteId}` | Selected site: pages, settings, languages, domains, collections, release, Assistant |
| `/studio/sites/{siteId}/pages/new` | Create page: blank (title only), template, custom layout + sections, or Use an app |
| `/studio/sites/{siteId}/pages/{pageId}` (`/preview`) | Editor and authorized preview, addressed by stable IDs |
| `/{handle}`, `/{handle}/{pageSlug}`, `/{handle}/{collection}/{item}` | Published site. Optional `/{handle}/tr/...` translations |
| `/{handle}/{appSlug}` | Installed app page (calendar, tasks, fitness, boards, assistant, jobs) |

Compatibility: keep `/s/{handle}`, `/p/{id}`, `/{username}/edit`, `/{username}/cv.pdf`, visitor chat and the Fitness PWA working until the equivalent released destination is confirmed. Reserve platform paths (`studio`, `login`, `api`, `en`, `tr`, ...) and in-site built-ins (`cv.pdf`, `chat`, `edit`, ...).

## Core flows

- **Create page, then edit.** A title alone creates one private draft and opens it in the editor. Templates, layouts, section choices and apps are optional. Sign-in keeps the title and site context. Retries never create duplicates.
- **Publish explicitly.** New pages start private. Publishing records a release snapshot; later draft edits go live only after the next explicit release. Visibility (public/private) and menu placement are independent.
- **App pages.** Calendar ships first (Add → Configure → Preview as visitor → Review and publish → Visit). Tasks, Fitness, Board, Assistant and Jobs reuse that pattern. Connected private sources never become public; public pages read a curated, approved projection.
- **Languages.** Studio interface language (`@shared/i18n`, EN/TR) is separate from authored content language. Never machine-translate customer text.

## Board structure

The Notion board ("Devhub showcase") has two kinds of tickets, ordered by **Implementation order**:

- **Feature tickets** (`PFG-0xx`, e.g. PFG-026 Studio home, PFG-027 Create a draft page) own shared behavior, routes and data contracts.
- **V12 screen tickets** (`V12 · ...`, e.g. PFG-043 MyDevStudio home) own one screen's content, visual states and evidence. Each names the V12 mockup locator, where to start in the repo, existing visual anchors and acceptance criteria.

Several feature tickets carry an "Implementation review · 4 December 2026 — Return to backlog" note listing exactly what is still missing. Read it first.
