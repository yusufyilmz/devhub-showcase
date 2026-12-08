# Studio app entry points

Paths below are relative to [apps/my-dev-studio](../../../../apps/my-dev-studio). Follow imports from the affected entry point to its current binding.

| Behavior | Start here |
| --- | --- |
| Homepage, locale and site shell | `app/page.tsx`, `app/layout.tsx`, `services/i18n`, `views/home` |
| Public portfolio and PDF | `app/[username]/page.tsx`, `app/[username]/cv.pdf/route.ts`, `services/portfolio`, `services/cv` |
| Sign-in and callback | `app/login/actions.ts`, `app/auth/callback/route.ts`, `services/admin/get-auth-handlers.ts` |
| Profile saves and revision conflicts | `app/[username]/edit/actions.ts`, `services/profile/profile-save.ts` |
| CV import and assistant workflows | `services/cv-import`, `services/assistant` |
| Managed portfolios | `app/studio/portfolios`, `services/management` |
| Billing | `app/studio/billing`, `app/api/billing`, `services/admin/get-billing.ts` |
| PageForge editing and publication | `app/studio/sites`, `services/pageforge` |
| Browser tests and fixture servers | `playwright.config.ts`, `uitests/e2e`, `uitests/visual` |

Read [the app manifest](../../../../apps/my-dev-studio/package.json) for the current development, build and test commands.
