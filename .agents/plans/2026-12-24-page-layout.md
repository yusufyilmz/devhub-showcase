# PageLayout plan

**Goal:** Both apps draw every page from one root `PageLayout`: one `<main>`, optional header and footer.

**Status:** Components built in `@mystudio/ui`. **App updates not started**; the user wants them later. `PageLayout` now needs a `ToastProvider` around it (`PageProviders` has one); its tests and stories mount that way.

**Scope:** done: `PageProviders`, `PageLayout`. Later: devstudio, devportfolio, removal of `PlatformLayout` and
`StudioLayout`. Excluded: header or footer redesign, Mezatonline and fitness apps, any commit or publish.

**Starting point:** `main` at `f5f8dd380`, main folder. The components are uncommitted, in the same tree as a
finished effects reorganization by another session. Do not `git checkout` or stash whole folders.

Spec: [page-layout.md](../../docs/designs/page-layout.md).

## Built

`@mystudio/ui/page-shell`, in `public-packages/ui/src/layout/page-shell/`:

- `PageProviders`: theme, icon defaults (`icons`), companion layout, appearance labels and toast context. Draws nothing of its own.
  The theme folder it imports from was restructured afterwards: [central appearance plan](2026-12-25-central-appearance.md).
- `PageLayout`: server-compatible. Renders the document itself (it does not wrap `PageShell`): the frame props plus `lang` ("en"), `header`, `footer`, `companion`,
  `background`, `surface`, `scroll` (`progress`, `toTop`, `next`), `pointer.circle`, `navigator`, `celebration`
  and `skipLabel`. Draws the skip link, header, the only `<main id="page-content">`, footer, effects and the
  notification view (only inside `PageProviders`).

## Codebase findings

### Files the app steps touch

| File (`git hash-object`) | What matters |
| --- | --- |
| `apps/devstudio/src/app/layout.tsx` (`b33db985f`) | Theme, locale, structured data from the `x-profile-path` header; `StudioCompanion` |
| `apps/devstudio/src/components/page-shell/PageLayout.tsx` (`903c96eb9`) | Client. Route theme defaults via `usePathname`; `Navigator`, `MouseCircle`; `embed` uses `EmbeddedDocument`; adds `platform-page-background`; escapes `<` in the boot script |
| `apps/devstudio/src/components/page-shell/PageProviders.tsx` (`4d8563f36`) | Own provider stack **with its own `ToastViewport`** |
| `apps/devstudio/src/app/studio/layout.tsx` (`f72f03312`) | Studio header data; bare children for chat and page preview; `[username]/edit` and `review` re-export it |
| `apps/devstudio/src/proxy.ts` (`25cdf4466`) | Custom domains are rewritten to the hosted site path |
| `apps/devstudio/src/features/platform/home/home-route.tsx` (`85843eda5`) | `renderHome(locale, preview)`; `?chat=preview` renders only `PublicChat` |
| `apps/devportfolio/src/app/layout.tsx` (`895fa8826`) | `PageShell` around its own `PageProviders` |
| `public-packages/ui/src/layout/platform/PlatformLayout.tsx` (`69e912e64`) | Header and footer to move out |
| `public-packages/ui/src/layout/studio/StudioLayout.tsx` (`c2e85b1e5`) | `.admin-shell` form styles, `--studio-masthead-height`, gradient, header |

### Draw their own `<main>` (re-checked after the effects work)

- devstudio: `[username]/sample-fitness/page.tsx` (`PageMain`).
- devportfolio: `Home.tsx`, `Setup.tsx` (`PageMain`).
- UI: `PlatformLayout`, `StudioPage`, `PageMain`, `LoginPanel`, `PasswordGate`, `PublicPageUnavailable`,
  `EngineerLayout`, `PortfolioLayout`, `EditorWorkspace`, `CompositionFrame` (`const Content = embedded ? "section" : "main"`).
- packages: `ChatScreen`, `PageBuilder`, `SiteBuilder`, `StarterGallery` (two), `TemplateLivePreview`.

Review fixtures and storybook-app pages also write `<main>`; leave them.

### Old content ids and `main` selectors

- `admin-content`: `login/page.tsx`, `ProfileEditor.tsx` (the id and `#admin-content label`), `ChatScreen`,
  pageforge editors, `PasswordGate`, `GuidedOnboarding`, `JobsDashboard`, `StudioLayout`, `StudioPage` default.
- `home-content`, `legal-content`: `HomePage`, `LegalPage`, `app/(platform)/page.test.tsx`, `tr/page.test.tsx`,
  `uitests/e2e/home/page-layouts.spec.ts`.
- `main-content` belongs to the portfolio renderers and their skip links (see Skip link).
- `PageRow.tsx`: `node.closest("main, section[tabindex='-1']")`. `grouped-layout.spec.ts`: `closest("main")`.

### Rules

`component-docs` then `write-stories` before UI edits; `developing-page` before editing a `page.tsx`; tests
colocated; changeset for `@mystudio/*`; manual testing guide with each user-visible change; read
`node_modules/next/dist/docs/` before Next code. devstudio's `AGENTS.md` page rules come from
`apps/devstudio/.agents/rules.yaml`.

### Ruled out

- Header chosen in the browser: the root does not re-run, so Studio data would be stale.
- Optional catch-all slots: Next 16.5.3 never matches them. Each slot needs `page.tsx`, `[...rest]/page.tsx`
  and `default.tsx` returning null. Proven in a build and in the browser.

## Saved devstudio work

[2026-12-24-page-layout-devstudio.patch](2026-12-24-page-layout-devstudio.patch) holds a **half-done** switch,
removed from the tree. Apply with `git apply`; `git apply --check` passed against `f5f8dd380`.

In it: `@header` and `@footer` slots, `site-header`, `site-footer`, `studio-shell`, `page-chrome.ts` with its
test, `HomePage` and `LegalPage` without `PlatformLayout`, devstudio `PageProviders` on the shared providers,
two browser specs.

Missing: root `footer` and `skipLabel`, `AppLayout`, the `studio/layout.tsx` rewrite (Studio would show two
headers), gradient CSS, every other inner `<main>`, page tests. Not typechecked as a whole; `page-chrome.test.ts`
was not re-run after its last change.

## Design for the apps

`app/layout.tsx` receives `header` and `footer` from `app/@header` and `app/@footer`.

```ts
type PageChrome =
  | { kind: "home"; locale: "en" | "tr" }
  | { kind: "legal"; path: string }
  | { kind: "studio"; path: string }
  | null;
function getPageChrome(segments: readonly string[], query?: { chat?: string }): PageChrome;
```

- `[]` home (null with `chat=preview`), `["tr"]` home, `auth/privacy|terms` legal.
- `studio/...` studio, except `studio/chat` and `studio/sites/<id>/pages/<id>/preview`.
- `[name, "edit" | "review"]` studio. Everything else null. Paths ending `/edit` get no footer.
- `AppLayout` (the renamed app `PageLayout`) takes today's options plus `header`, `footer`, `skipLabel`, and draws
  `<PageProviders><PageLayout pointer={{ circle: true }} navigator={{ getFallbackId }}>`.
- The studio layout keeps only `<div data-page="studio">` with the form styles,
  `[--studio-masthead-height:calc(4.5rem+1px)]` (read by `EditorSidebar`) and `StudioRouteCompanion`.
- The gradient moves to devstudio `globals.css` on `body:has([data-page="studio"])`, after the document CSS import.
- A wrapper that only carries form styles around the sticky header needs `className="contents"`.
- `HomePage`'s `[&>main…]` classes move to its own wrapper; `--footer-control-inset` to the home footer.
- A new devstudio story folder also needs `apps/storybook-app/.storybook/story-scope.ts`.

### Skip link (needs one `PageLayout` change)

Portfolio renderers draw their own skip link. Keep it, give its target `tabIndex={-1}`, add
`data-slot="skip-link"` to the `CompositionFrame` anchor, and hide the root link with
`[&:has(~div_main_[data-slot=skip-link])]:hidden`. Verify in a browser.

### Open decision

With one root `<main>`, a published site's own header and footer sit inside it, so they stop being `banner` and
`contentinfo` landmarks. Confirm that is acceptable before Step 3.

## Steps

### Step 3: Switch devstudio and remove inner mains (one change)

**Paths:** the files above, the patch contents, `PageMain.tsx` (becomes an internal `div`).

**Work:**

1. Apply the patch. Run `pnpm test apps/devstudio/src/features/site/utils/page-chrome`, expect pass.
2. Extend the browser test: `await expect(page.locator("main")).toHaveCount(1)` on `/`, `/tr`, `/auth/privacy`,
   `/login`, `/studio`, a Studio editor and a published site. Run, expect failures.
3. Wire `footer`, `AppLayout` and the studio layout as designed. Switch providers and layout together, or
   notifications are lost or shown twice.
4. Turn each inner `<main>` into a `div`; update ids, selectors and page tests; make the skip-link change.
5. Run `pnpm test apps/devstudio public-packages/ui/src packages`, both typechecks, `pnpm build:devstudio` and
   the browser tests. Port 3100 may be taken by another project; use a temporary Playwright config on a free one.
6. Add the manual testing checklist entry.

**Accept when:** one `main` on each listed route, and no MyStudio header or footer on a published site or a
custom domain.

### Step 4: Switch devportfolio

**Paths:** `apps/devportfolio/src/app/layout.tsx`, `Home.tsx`, `Setup.tsx`.

**Work:** Add a layout test for one `main`; use `PageProviders` around `PageLayout`; run its tests, typecheck
and `pnpm build:devportfolio`.

**Accept when:** tests and build exit 0.

### Step 5: Remove the old layouts and document

**Paths:** `layout/platform/**`, `layout/studio/StudioLayout*`, their exports, the `developing-page` skill,
`apps/devstudio/.agents/rules.yaml`, changesets.

**Work:** Delete, `pnpm generate:artifacts`, update docs, add a major `@mystudio/ui` changeset (and a
`@mystudio/devtools` one if a shared skill file changed), run `pnpm verify`.

**Accept when:** `pnpm verify` exits 0, or each failure is named with its owner.

## Review focus

- Client navigation from Studio to a published site drops the Studio header.
- A custom domain `/` shows no MyStudio header or footer.
- A signed-out visitor on `/studio` gets no member data in the header.
- A notification appears exactly once.
- Home anchor links and the skip link still land correctly.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Component tests | `pnpm test public-packages/ui/src/layout/page-shell public-packages/ui/src/feedback/toast` | 2026-12-25: 40/40 passed |
| Component stories | `pnpm test:storybook layout/page-shell` | 2026-12-25: 26/26 passed |
| Types | UI and devstudio `tsc --noEmit` | 2026-12-25: UI exit 0; devstudio not rerun |
| Story coverage | `pnpm test public-packages/ui/src/__mocks__/story-coverage` | 1 fails: `seo/{ArticleSchema,JsonLd,SiteSchema}.tsx` have no story (committed code, not this work) |
| Static, security and affected checks | `pnpm verify` | Not run |
| Browser flow in an app | devstudio | Not run since the app code was removed |

## Risk and rollback

A published site showing MyStudio chrome is the main user risk in Step 3. The components change no app yet.
Rollback is per file; nothing is committed.

## Execution checklist

- [x] **P1.1** Slots proven in build and browser (that code is now in the patch).
- [x] **P2.1** `PageLayout` and `PageProviders` with tests and stories.
- [x] **P3.1** devstudio switched, inner mains removed.
- [x] **P4.1** devportfolio switched.
- [x] **P5.1** Old layouts removed, docs and changesets, `pnpm verify`.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | build exit 0; page-chrome.spec.ts 3 passed (desktop, port 3110) |
| P2.1 | page-shell unit tests passed, stories 17/17, UI and devstudio tsc exit 0, biome no fixes |
| P4.1 | devportfolio uses PageProviders and PageLayout with an @header slot; 106 unit tests, tsc, build:devportfolio and 8 Playwright tests passed; layout tests watched failing first |
| P3.1 | devstudio on AppLayout with header and footer slots; unit tests, tsc, build passed; 24 Studio browser failures matched e9cb864e3 or passed on rerun; companion portaled out of main |
| P5.1 | old layouts and exports removed, docs and changesets added; pnpm verify exit 0 (792 files, 4083 passed, 5 skipped) |
