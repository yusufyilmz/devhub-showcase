# Visual baseline and navigation mapping (PFG-029)

Status: mapping drafted from the code; screenshots not yet captured. Captures run through the `visual-chromium` Playwright project (`pnpm --filter my-dev-studio test:ui`), which needs the fixture environment. E2E is disabled in this checkout, so the baseline is blocked until that project runs.

## Required captures (Notion)

Viewports: 375×812, 768×1024, 1440×900, plus 320 px, 200% zoom, keyboard focus and reduced motion. States: loading, empty, error, access-denied, disabled; light, dark, system, one alternate brand, Compact and Spacious density. Labels: long Turkish labels, once i18n is in place.

## Surfaces and the shared components they reuse

| Surface (new route) | Existing screen | Shared components to reuse |
| --- | --- | --- |
| `/` and `/tr` homepage | `app/page.tsx`, `views/home/HomePage.tsx` | `@shared/ui/page-shell`, `@shared/ui/navigation/site-header`, `@shared/ui/navigation/footer`, hero section |
| `/login` | `app/login/page.tsx` | page-shell, form controls, `@shared/ui/forms/*` |
| `/studio` (account) | `app/studio/page.tsx` | `@shared/assistant/portfolio` `StudioShell`, `@shared/ui/navigation/app-sidebar`, `team-switcher` |
| `/studio/sites`, `/studio/sites/[siteId]` | `app/studio/sites/*` | `StudioShell`, `page-header`, `@shared/ui/studio-button`, `tabs` |
| `/studio/sites/[siteId]/pages/[pageId]` | PageForge editor | `section-navigator`, `breadcrumb`, `page-header` |
| `/{handle}` (published site) | `views/pageforge/public-site.tsx` | `PageForgePageComposition`, `@shared/ui/navigation/navbar`, `footer`, `language-switch` |
| `/{handle}` (portfolio) | `app/[username]/page.tsx` | `PortfolioLayout`, `profile-menu` |
| `/{handle}/calendar`, `/tasks`, `/fitness`, `/boards`, `/assistant`, `/jobs` | placeholders | To be built on the same `page-shell` + `page-header` pattern |
| `/portfolios/examples/{slug}` | `app/portfolios/examples/[slug]` | `PortfolioLayout` |
| `/studio/reviews` | `app/studio/reviews` | `StudioShell` |

## Navigation patterns to map (for the review)

- **Site header (public):** `site-header`, `navbar`, `brand`, `language-switch`. Shows the handle's pages and the locale switch.
- **Studio shell:** `StudioShell` with `app-sidebar`, `team-switcher` (handle switcher), `profile-menu`. The active handle is shown in the switcher.
- **Breadcrumb / page header:** `breadcrumb`, `page-header` inside Studio screens.
- **Mobile:** the sidebar collapses; check at 375 px.

## Gaps to decide with the review

- No component exists yet for the handle switcher; `team-switcher` is the closest.
- The published-site header has no product switcher; the proposal does not require one on public pages.
- Calendar, Tasks, Fitness, Boards, Assistant and Jobs placeholders use no shared surface yet.
