# Studio app entry points

Paths below are relative to [apps/my-dev-studio](../../../../apps/my-dev-studio). Follow imports from the affected entry point to its current binding.

| Behavior | Start here |
| --- | --- |
| Homepage, locale and site shell | `src/app/(platform)/page.tsx`, `src/app/layout.tsx`, `src/lib/i18n`, `src/features/platform/home` |
| Public portfolio and PDF | `src/app/[username]/[[...path]]/page.tsx`, `src/app/[username]/cv.pdf/route.ts`, `src/features/portfolios/public`, `src/features/cv` |
| Sign-in and callback | `src/app/(platform)/login/actions.ts`, `src/app/(platform)/auth/callback/route.ts`, `src/features/auth/get-auth-handlers.ts` |
| Profile saves and revision conflicts | `src/app/[username]/edit/actions.ts`, `src/features/portfolios/profile-save.ts` |
| Profile publishing and Google profile import | `src/features/portfolios/publishing`, `src/features/portfolios/google-import` |
| Account preferences and language | `src/features/account/preferences`, `src/features/account/locale` |
| Calendar access and Google Calendar | `src/features/calendar`, `src/features/calendar/google` |
| Job workspace, discovery and research | `src/features/jobs/workspace`, `src/features/jobs/discovery`, `src/features/jobs/research` |
| CV import and assistant workflows | `src/features/cv`, `src/features/assistant` |
| Managed portfolios | `src/app/studio/portfolios`, `src/features/managed-portfolios` |
| Billing | `src/app/studio/billing`, `src/app/api/billing`, `src/features/billing/get-billing.ts` |
| PageForge editing and publication | `src/app/studio/sites`, `src/features/pageforge` |
| Browser tests and fixture servers | `playwright.config.ts`, `uitests/e2e`, `uitests/visual` |

Read [the app manifest](../../../../apps/my-dev-studio/package.json) for the current development, build and test commands.
