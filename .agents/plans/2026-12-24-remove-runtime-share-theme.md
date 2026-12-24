# Remove runtime and share theme features plan

**Goal:** `@mystudio/ui` owns visitor theme features and the shared notification pieces, `packages/runtime` is gone, and MyStudio and Mezatonline can use the same published packages.

**Status:** Implemented. P6.1 is open: `check:unused` and `verify` fail or are unconfirmed, and the browser specs were not run.

**Scope:** `packages/runtime` and its consumers, `public-packages/{ui,services}`, the rules and docs that describe them, and MyStudio's Turkish theme panel. Out: any change in `../mezatonline` (read-only reference), migrations, commits, publishing, saved browser data migration.

**Starting point:** `main` at cf4d5fcfc, clean tree. It continues [runtime by feature](2026-12-24-runtime-by-feature.md), whose P7.2 and P8.1 are superseded by this plan's final checks.

**Follow these rules:** write tests for current behavior before moving code and failing tests before new behavior; move code, tests, exports and callers together; no forwarding modules; never weaken tests, types or lint; do not stage, commit, push or publish. Use Node 26.13.1.

## Design

### Theme in `ui`

| Piece | Path | Entry |
| --- | --- | --- |
| Saved record format, read by the store and the bootstrap script | `theme/document/theme-record.ts` | `@mystudio/ui/theme/document` (server-safe) |
| `createThemeStore({ storageKey, version })` | `theme/provider/theme-store.ts` | `@mystudio/ui/theme/provider` (client) |
| `ThemeProvider` | `theme/provider/ThemeProvider.tsx` | same |
| `useThemeSettings`, `useThemeSync`, `useThemeAccount` | `theme/provider/useThemeStore.ts` | same |

- Each app creates one store and passes it to the provider. `ui` holds no app names or keys, and adds no dependency (no `zustand`).
- The store offers `getState`, `setState`, `subscribe`, `hydrate`, `reload` and `connectAccount`.
- Account sync lives in the store. `connectAccount({ values, save })` shows account values over the guest's, stops writing guest storage, sends user changes to `save(change, settings)`, keeps failed changes and retries them on focus or on the next change, and `disconnect()` restores the guest's saved choices. MyStudio sends `change` (changed keys); Mezatonline sends `settings` (everything). `save` must reject on failure.
- One user never sees another's theme: an account switch disconnects first, so unsaved changes of the previous account are dropped and guest choices are reloaded before the next account applies.
- Reset sets the mode to `resetMode` (default `system`, MyStudio's behavior) and clears preferences, so the host's page defaults show.
- `defaultPointerEffects={false}` writes `data-effect-allow-pointer-effects="0"` as a page default. The visitor's `effect-allow-pointer-effects` choice overrides it. This also turns off other pointer effects for that host.
- `MouseCircle` follows `--effect-allow-pointer-effects` in CSS, so changes are live and reduced motion and touch screens still win.

### Theme controls

`AppearanceConfigProvider` (in `theme/appearance`) supplies `labels` and `hidden` to the panel, dialog and `ThemeToggle`. English is the default. Names are looked up by `<setting>.<value>`, then by id. Search matches the shown names with the labels' locale. `hidden` affects only the visitor panel. Builder and picker components keep their roles.

### Runtime removal

| Part | New owner |
| --- | --- |
| Chat and companion storage keys | `packages/assistant` |
| Draft key | `packages/pageforge/src/drafts` |
| Theme and user keys | each app |
| `accountPreferenceSession` | `packages/assistant/src/companion`, exported from `@internal/assistant/companion` |
| `CvLibrary` context | deleted; `load` and `save` are props. Its two types move beside `CvVersionsEditor` so both apps share one |
| `PortfolioActions` | `apps/devstudio/src/features/pageforge/portfolios`; `AiProfileEditor` takes `loadKnowledge`; assistant owns `ProfileSaveInput` and `ProfileActionResult` |
| `StudioRequest` | `apps/devstudio/src/components/page-shell` |

### Notifications

`services`: `classifyPushFailure(error)` returns `expired` (404 or 410), `retry` or `failed`, and `parseVapidConfig` returns a config or `null`. `ui`: `Notifications` takes `copy`, `seeAllHref`, item `href` and `notice`. Defaults look and behave as before.

## Steps

1. **Theme record and store.** Tests for the record round trip, storage blocking, two store configurations, tab reload and account isolation; then the code.
2. **Theme provider.** Move the provider test to `ui` with a MyStudio-like and a Mezatonline-like host, move the provider, move both apps over, delete `runtime/src/theme`, add stories for account saving and errors.
3. **Panel translation and hidden settings.** Failing tests, `AppearanceConfigProvider`, Turkish and English catalogs in `packages/config`, stories.
4. **Mouse glow.** Failing test and story with a browser assertion.
5. **Keys and account session** to assistant, pageforge and the apps.
6. **Studio contexts** as in the table; storybook decorator still answers requests locally.
7. **Delete `packages/runtime`** and every reference: manifests, lockfile, next configs, docs, rules, skills, catalogs.
8. **Push failure and VAPID helpers** with tests, `createPushSender` accepting the validator's result, changeset.
9. **Notification copy, links and notice** with tests, stories and changeset.
10. **Conventions and docs**, regenerate `AGENTS.md` and catalogs, manual testing guide.
11. **Final checks.**

After each step: affected `pnpm test {changedFolder}`, pnpm typecheck:affected, pnpm lint:fix, `check:exports`

## Final Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Baseline | `pnpm typecheck`, `pnpm test:unit` before changes | Not run |
| Unused, catalogs, agents | `pnpm check:unused`, `check:catalogs`, `check:agents` | Not run |
| Docs | `pnpm check:docs`, `check:links`, `check:skills` | Not run |
| Naming | `pnpm exec devtools check-conventions --errors` | Not run |
| Builds | `pnpm build:devstudio`, `pnpm build:devportfolio` | Not run |
| Browser flows | theme, companion, chat and draft Playwright specs | Not run |
| Verify | `pnpm verify` | Not run |
| Release | `pnpm changeset:status`; built packages contain every new public path | Not run |
| Removal | no `@internal/runtime` or `packages/runtime` outside old plans and evidence | Not run |

The earlier plan records two theme font browser tests that already failed. Report them separately.

## Risk and rollback

| Risk | Control |
| --- | --- |
| One user's theme shown to another | Account switch and sign-out tests |
| Guest choices overwritten by account values | Store writes no guest storage while connected |
| A public API that fits only MyStudio | Tests with two host configurations |
| Flash before first paint | Bootstrap script and store share the record format |

Each step can be reverted alone. Nothing touches the database.

## Execution checklist

- [x] **P0.1** Record the baseline.
- [x] **P1.1** Theme record and store in `ui`.
- [x] **P1.2** `ThemeProvider` and account sync in `ui`; both apps moved; runtime theme deleted.
- [x] **P2.1** Translatable panel, dialog and toggle, with Turkish text for MyStudio.
- [x] **P2.2** Hidden settings.
- [x] **P2.3** Mouse glow follows the pointer effects setting.
- [x] **P3.1** Storage keys and account preference session moved to their owners.
- [x] **P3.2** `CvLibrary`, `PortfolioActions` and `StudioRequest` moved.
- [x] **P3.3** `packages/runtime` deleted with every reference.
- [x] **P4.1** Push failure classifier and VAPID validator.
- [x] **P4.2** Notification copy, links and notice.
- [x] **P5.1** Conventions, docs, rules, skills, changesets and manual guide.
- [ ] **P6.1** Final checks.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P0.1 | Node 26.13.1: typecheck exit 0; test:unit 734 files, 3652 passed, 4 skipped. |
| P1.1 | Record and store tests written first (failed: module missing), then pass; bootstrap tests unchanged and pass. |
| P1.2 | Provider test moved to ui with two host configurations; account hook tests and ThemeProvider stories 3/3; both apps moved; typecheck 14/14. Browser specs run in P6.1. |
| P2.1 | AppearanceConfigProvider test and 4 stories pass; en/tr catalogs; coverage test for every setting, option and effect group; lint and typecheck pass. |
| P2.2 | Hidden settings leave panel, search and companion controls (unit test and story). |
| P2.3 | Story assertions failed before the class and pass after: computed filter opacity(0) when disallowed, opacity(1) when allowed. Provider test covers host default off and visitor override. |
| P3.1 | Keys and account session moved; typecheck 14/14; assistant, pageforge and Studio tests pass. |
| P3.2 | Contexts moved or deleted; typecheck:affected 14/14; 1419 tests in both apps, assistant and pageforge pass; check:imports clean. |
| P3.3 | packages/runtime removed with manifests, lockfile, next configs, docs, rules and skill; no reference outside old plans and evidence; check:links, check:docs, check:agents, check:catalogs, check:skills pass. |
| P4.1 | Tests written first then pass; existing queue tests unchanged and pass. |
| P4.2 | 3 new tests failed before and pass; socials tests 52 pass; Notifications stories 9/9; typecheck:affected clean. |
| P5.1 | Conventions, docs, rules, skill, four changesets and manual guide section updated; doc checks pass. |
