# MyDevStudio page route structure

Status: proposal. Sources: Notion "MyDevStudio Product Requirements and Rollout Plan", Notion V12 screen pages (Studio, handles and site settings; Published sites; Portfolio, CV and visitor chat), and `docs/MyDevStudio-Mockups-V12.html`. Decisions marked **(call)** are mine where the sources disagree or are silent; confirm them before building.

## 0. Route tree

```tree
/                                  MyDevStudio home (en)
├── tr/                            home (tr)
├── login                          sign-in
├── account                        account home: handles, switcher
│   ├── sites                      site list, claim a handle
│   ├── billing
│   ├── portfolios                 owner's portfolio and CV list
│   ├── reviews                    reviews the account wrote or received
│   └── jobs                       redirect → owner's /{handle}/jobs
├── portfolios/
│   ├── examples/{slug}            public example portfolios
│   └── {id}                       legacy /p/{id} → redirect
├── api/*                          API routes (not a handle)
├── fonts/*                        font assets
├── s/{handle}/*                   legacy URL → redirect to /{handle}/*
│
└── {handle}                       public site or portfolio
    ├── (homepage)                 published homepage
    ├── about, pricing, menu ...   authored pages
    ├── {page}                     any published authored page
    ├── {collection}/{item}        collection and entry
    ├── tr/{page}                  published translation
    ├── portfolio                  personal portfolio
    ├── cv.pdf                     public CV
    ├── chat                       visitor chat
    ├── access                     password / access gate
    ├── icon.svg
    │
    ├── studio                     owner: site editor home
    │   ├── pages/new              create page (title → template / layout / app)
    │   ├── pages/{pageId}         page editor (private draft)
    │   │   └── preview            owner preview
    │   ├── settings
    │   ├── languages              page translations
    │   ├── domains                domains and aliases
    │   ├── release                review and publish
    │   ├── collections
    │   └── assistant              PageForge assistant
    ├── edit                       owner: portfolio editor
    ├── review                     owner: portfolio review
    ├── homepage                   owner: personal homepage choice
    │
    └── apps (optional, private draft until released)
        ├── calendar
        ├── tasks/week
        ├── fitness
        │   ├── week
        │   ├── workouts/{slug}
        │   ├── meals/{slug}
        │   └── reminders
        ├── boards
        │   └── {slug}
        ├── assistant
        ├── jobs
        └── sample-fitness         public fixture (fake data)
```

Notes: `s` is kept only for old links, so `/s/{handle}/*` redirects to `/{handle}/*`. `tasks` shows only `/week` in the tree; `/tasks` (Today) is the parent page. The same applies to `fitness`, whose Today view is the parent.

## 1. Rules

1. Every site, portfolio and app page lives under `/{handle}`.
2. Top-level paths are only the platform: `/`, `/tr`, `/login`, `/account`, `/api`, `/fonts`, `/portfolios`, plus static files.
3. **(call) `/studio` is removed.** The mockups' `/studio/sites`, `/studio/billing` and `/studio/jobs` move to `/account/*`. The site editor (`/studio` in the mockups) becomes `/{handle}/studio`, because the mockup uses that name for the site editor. If "studio" must disappear from every URL, rename it to `/{handle}/edit` and move the portfolio editor to `/{handle}/portfolio/edit`.
4. Owner-only paths are checked on the server, including direct links and the requests they make.
5. Legacy URLs keep working: `/s/{handle}/*` redirects with a permanent status to `/{handle}/*`, and existing `/{username}/*` links are kept as aliases of the same handle.

## 2. Platform routes (top level)

| Route | Purpose | Mockup | Existing code | Status |
| --- | --- | --- | --- | --- |
| `/` | MyDevStudio homepage (English). Introduces PageForge, Portfolio Builder and MyFitness. | Marketing | `app/page.tsx` | Update |
| `/tr` | Same homepage in Turkish | Marketing | none | New |
| `/login` | Sign-in; resumes the chosen flow | Marketing and sign-in | `app/login/` | Update |
| `/account` | Account home: owned handles, switcher, new handle | Account Studio | `app/studio/page.tsx` | Move + rename |
| `/account/sites` | Site list, create a site, claim a handle | Sites | `app/studio/sites/` | Move |
| `/account/billing` | Billing (account-wide) | Account | `app/studio/billing/` | Move |
| `/account/jobs` | Job Hunter entry, redirects to the owner's jobs app page | Jobs | `app/studio/jobs/` | Move + compat |
| `/account/portfolios` | Owner's portfolio and CV list across handles | Portfolio, CV | `app/studio/portfolios/` | Move |
| `/account/calendar`, `/account/chat`, `/account/trello` | **(call)** Account-level tools retained only as redirects to the owner's handle page | Assistant, Calendar, Board | `app/studio/calendar/`, `chat/`, `trello/` | Redirect |
| `/portfolios/examples/{slug}` | Public example portfolios | Marketing examples | `app/p/examples/` | Move from `/p` |
| `/portfolios/{id}` | Existing public portfolio by ID; redirects to its handle | — | `app/p/[id]/` | Move, then redirect |
| `/account/reviews` | Reviews the account wrote or received | — | `app/(site)/reviews/` | Move |
| `/api/*` | API routes | — | `app/api/` | Keep, not a handle |
| `/fonts/*` | Font assets | — | `app/fonts/` | Keep |
| `/s/{handle}/*` | Legacy PageForge public route | — | `app/s/[handle]/[[...path]]` | Redirect to `/{handle}/*` |

Account pages need a signed-in account. Signed-out visitors get the sign-in page with the chosen flow kept.

## 3. Public handle routes (visitors)

| Route | Purpose | Mockup | Existing code | Status |
| --- | --- | --- | --- | --- |
| `/{handle}` | Published homepage. For a portfolio: only if the owner opts in; otherwise the portfolio at `/{handle}/portfolio`. | Restaurant home, Personal homepage choice | `app/[username]/page.tsx`, `app/s/[handle]` | Merge |
| `/{handle}/about` | Published page (authored) | Restaurant about | `app/s/[handle]/[[...path]]` | Keep |
| `/{handle}/tr/about` | Published Turkish translation of a page | Restaurant about · Türkçe | none | New |
| `/{handle}/pricing`, `/{handle}/menu` | Authored pages | Pricing, Restaurant menu | PageForge | Keep |
| `/{handle}/{page}` | Any published authored page | Product detail | PageForge | Keep |
| `/{handle}/{collection}` | Published collection list | Published collection | PageForge collections | Keep |
| `/{handle}/{collection}/{item}` | Collection entry | Collection entry | PageForge collections | Keep |
| `/{handle}/portfolio` | Personal portfolio | Personal portfolio | `app/[username]/page.tsx` | Keep |
| `/{handle}/cv.pdf` | Public CV PDF, where published | Public CV | `app/[username]/cv.pdf/` | Keep |
| `/{handle}/chat` | Visitor chat (public mode) | Visitor chat | `app/[username]/chat/` | Keep |
| `/{handle}/icon.svg` | Handle icon | — | `app/[username]/icon.svg/` | Keep |
| `/{handle}/access` | Password or access gate for a private or protected page | — | `app/[username]/access/` | Keep |

Visitors see only published pages. Private pages return "not found" to visitors and are shown only in owner preview. Hiding a navigation link keeps a published URL reachable.

## 4. Owner routes under a handle

These are signed-in, owner or editor only.

| Route | Purpose | Mockup | Existing code | Status |
| --- | --- | --- | --- | --- |
| `/{handle}/studio` | Site editor home: pages, preview, release state | Site Studio · Pages | `app/studio/sites/[id]` (site-scoped) | Move |
| `/{handle}/studio/pages/new` | Create page: title, then optional template, custom layout, or app | Create page | PageForge create | New |
| `/{handle}/studio/pages/{pageId}` | Page editor (private draft) | Page editor | PageForge editor | Move |
| `/{handle}/studio/pages/{pageId}/preview` | Owner preview | Preview | PageForge preview | Move |
| `/{handle}/studio/settings` | Site settings: name, theme, default language | Site settings | `sites` settings | Move |
| `/{handle}/studio/languages` | Page translations | Page translations | none | New |
| `/{handle}/studio/domains` | Domains and aliases | Domains and aliases | `domain-routing` | Move |
| `/{handle}/studio/release` | Review and publish; releases and withdrawal | Release flow | `release` | Move |
| `/{handle}/studio/collections` | Collections and entries | Collections | PageForge collections | Move |
| `/{handle}/studio/assistant` | PageForge assistant | Assistant | `pageforge/assistant` | Move |
| `/{handle}/edit` | Portfolio editor (legacy portfolio, existing editor) | Portfolio editor | `app/[username]/edit/` | Keep |
| `/{handle}/review` | Portfolio review | — | `app/[username]/review/` | Keep |
| `/{handle}/homepage` | Personal homepage choice (portfolio only) | Personal homepage choice | none | New |

## 5. Optional app pages under a handle

Each app page starts as a private draft from **Use an app** and is published by an explicit release.

| Route | Purpose | Mockup | Existing code | Status |
| --- | --- | --- | --- | --- |
| `/{handle}/calendar` | Calendar app page (first app to ship) | Calendar app page | `app/studio/calendar/` | Move, then app |
| `/{handle}/tasks`, `/{handle}/tasks/week` | Tasks: Today and Week views | Tasks | none | New |
| `/{handle}/fitness`, `/{handle}/fitness/week` | Fitness: Today and Week views | Fitness app page | `apps/my-fitness-app` | New, reuse app |
| `/{handle}/fitness/workouts/{slug}`, `/{handle}/fitness/meals/{slug}` | Workout and meal detail | Fitness | Fitness app | New |
| `/{handle}/fitness/reminders` | Private reminder settings | Fitness | Fitness app | New |
| `/{handle}/boards`, `/{handle}/boards/{slug}` | Board directory and detail | Board | `app/studio/trello/` | Move, then app |
| `/{handle}/assistant` | Assistant app page (private: permitted context; public: approved material) | Assistant | `packages/assistant` | New app page |
| `/{handle}/jobs` | Jobs app page: private tracker, curated public listing | Jobs | `app/studio/jobs/` | Move, then app |
| `/{handle}/sample-fitness` | **(call)** Public fictional Fitness demo | Fitness demo | MyFitness demo | New; lives under the handle, uses fixtures only |

The mockup uses both `/{handle}/board` and `/{handle}/boards`. I chose `/boards` to match the Board page's list-and-detail pattern. Keep `/board` as a redirect if the other form appears in any link.

## 6. Reserved names

Enforced in one list, used by both the TypeScript and SQL checks. A test fails if they drift.

**Top level (cannot be a handle):** `account`, `login`, `api`, `fonts`, `portfolios`, `s` (old links only), `tr`, `en`, `admin`, `studio`, `share.png`, `cv.pdf`, `static`, `_next`, `favicon.ico`, plus the existing list: `logout`, `settings`, `new`, `www`, `auth`, `edit`, `cv`.

**Inside a handle (cannot be an authored page slug):** `studio`, `edit`, `review`, `access`, `chat`, `cv.pdf`, `icon.svg`, `portfolio`, `homepage`, `calendar`, `tasks`, `fitness`, `boards`, `board`, `assistant`, `jobs`, `sample-fitness`, `tr`, `en`.

The current lists in code are missing several of these. The SQL constraint lacks `studio`.

## 7. Locale behaviour

- `/` is English; `/tr` is Turkish. These are the only platform locale roots.
- Owner tools under `/{handle}/...` follow the signed-in interface language, and the handle in the URL never changes with language.
- Published site translations use `/{handle}/{locale}/...`. Locale segments are reserved, so a page cannot be called `tr`.

## 8. Build order

1. Reserved-name list (single source) and the drift test.
2. Redirects: `/s/*` → `/{handle}/*`, `/p/*` → `/portfolios/*`, `/reviews` → `/account/reviews`, `/studio/*` → `/account/*` or `/{handle}/studio`, and `/board` → `/{handle}/boards`.
3. `/{handle}` public homepage with legacy portfolio opt-in.
4. Owner studio routes (`/{handle}/studio/*`) using the existing PageForge screens.
5. Calendar app page, then Tasks, Fitness, Boards, Assistant and Jobs with the same draft and release flow.

## 9. Open items

- Confirm `/account` and the `/account/*` pages (my call) versus keeping all account tools as `/{handle}/...` redirects.
- Confirm whether `/{handle}/studio` should be renamed. The mockup uses "Studio" for the site editor.
- The board route: `/boards` (my call) versus `/board`.
- `sample-fitness`: confirm it stays a public fixture under the handle.

## Implementation status (2026-12-04)

Routing decision: the Notion proposal (single `/studio` workspace with `/studio/sites/{siteId}/...`, public `/{handle}`) is approved; it supersedes the `/account/*` and `/{handle}/studio` parts of this file.

Done:

- Reserved top-level names in one list: `packages/lib/src/schemas/profile/username.ts`.
- Migration `supabase/migrations/20261204090000_reserved_handles.sql`: preflight that fails on existing clashes, then applies the same list to portfolio usernames and site handles.
- Drift test `username.test.ts` checks the TypeScript and SQL lists match (passes).

Not done:

- Migration not applied to any database.
- Studio routes, redirects (`/s`, `/p`, `/reviews`, `/{handle}/studio`), site-ID routes and app pages.

## Correction: app pages are categories, not routes (V12 "Use an app")

Source: `MyDevStudio-Mockups-V12.html`, screens `site-app-library`, `site-app-settings`, `site-calendar-draft`.

- Six app **types** form a catalog: Calendar, Tasks, Fitness, Board, Assistant, Jobs.
- Adding one to a site creates an app **page** in that site, with its own title, path, audience and release state. The path is chosen by the owner (the mockup suggests `calendar`, `boards`), so nothing is hard-coded in `app/`.
- Studio: **Create page → Use an app** (library), and **App pages** lists the installed pages for the site with their URL, audience, source and release state. Configure opens the draft for that one page.
- Routing: installed app pages resolve through the handle catch-all (`/{handle}/{pageSlug}`) and render by the page's type. There are no fixed `/{handle}/calendar` or `/{handle}/fitness` folders.
- Removed: the placeholder folders `app/[username]/{calendar,tasks,fitness,boards,assistant,jobs,sample-fitness}`.
- Studio routes for this: `/studio/sites/{siteId}/pages/new` (includes the app library), and `/studio/sites/{siteId}/apps` (installed app pages, placeholder).
