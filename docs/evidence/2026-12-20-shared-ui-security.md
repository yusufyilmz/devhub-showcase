# Shared UI security review, 2026-12-20

The local review of [@mydevstudio/ui](../../public-packages/ui/package.json) found one issue with password submission. The fix and regression tests passed locally. Browser and registry checks remained incomplete.

The review started at `9912e7a100ecdb723c4dcd63d0c311057f4a2235` on `main`. The results below include the local fix. The review covered sign-in, link handling, embedded media, storage, logging and the npm package contents.

## F1 · Password submission before JavaScript loads

The [password form](../../public-packages/ui/src/forms/site-login/login-panel.tsx) now declares POST and targets the host's session endpoint in the initial HTML. Before the fix, the [server-rendered markup test](../../public-packages/ui/src/forms/site-login/login-panel.test.tsx) reported GET. The regression test now verifies both the method and destination. The JavaScript handler still submits JSON by POST.

The [Studio login page](../../apps/my-dev-studio/src/app/(platform)/login/page.tsx) supplies the fixed [session path](../../packages/config/src/urls/index.ts) `/api/auth/session`. The [sign-in handler](../../public-packages/services/src/auth/create-auth-handler.ts) expects JSON, so completing sign-in in Studio still requires JavaScript. Other applications must supply a trusted endpoint through the [login configuration](../../public-packages/ui/README.md#sign-in-and-localization).

## Verification

| Area | Local result |
| --- | --- |
| Tests | All 1,043 UI tests passed in 226 files, including 12 sign-in tests. Another 28 shared auth tests and 14 Studio auth tests passed. |
| Typecheck and lint | `pnpm exec tsc --noEmit -p .` passed in the UI workspace. Biome passed on 1,364 files. |
| Links and media | Tests covered [new-tab link attributes](../../public-packages/ui/src/navigation/link/Link.test.tsx), [sandboxed previews](../../public-packages/ui/src/displays/iframe-preview/IFramePreview.test.tsx), [unsupported media URLs](../../public-packages/ui/src/displays/media/Media.test.tsx) and [consent before embedding video](../../public-packages/ui/src/displays/video-player/VideoPlayer.test.tsx). |
| Privacy | The reviewed login code sends credentials to the configured endpoint. Source checks found no direct console logging, browser storage or cookie access in the shipping UI components. [Billing controls](../../public-packages/ui/src/displays/billing/BillingActions.tsx) delegate actions to the host. The host remains responsible for authorization. |
| Secrets | Gitleaks 8.30.1 reported no matches in the UI directory, the three commits scanned under its current path or the extracted candidate. The worktree secret check also passed. |
| Packaging | The 596-file archive included the corrected login panel. A clean offline install with lifecycle scripts disabled passed checks for all 239 export targets and imports. The [consumer](../../public-packages/ui/docs/npm.md) passed both strict and non-strict TypeScript checks. |
| Dependency advisories | DNS blocked the local audits. The [GitHub validation job](https://github.com/yusufyilmz/mydevstudio/actions/runs/50637582347/job/156250232925) ran the workspace audit and reported no known vulnerabilities before a separate consumer installation failure. |
| Browser checks | The Storybook test server could not bind a local port. A separate Chromium launch failed with a permissions error. No manual browser, live provider or production verification ran. |

## Follow-up

Run the [sign-in checklist](../testing/manual-testing.md#authentication) on an isolated preview, including steps 7 and 8. Repeat the login stories in Chromium and confirm the latest [package validation](https://github.com/yusufyilmz/mydevstudio/pull/270/checks) before release.
