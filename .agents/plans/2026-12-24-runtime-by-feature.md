# Runtime by feature plan

**Goal:** Each hook, context, store and storage adapter sits with the feature that owns it. Generic browser storage and user state move to `@mystudio/services`, so both apps here and Mezatonline can use one copy. `@internal/runtime` keeps only MyStudio browser state that several apps or packages share. Users see no change.

**Status:** Superseded by [remove runtime and share theme features](2026-12-24-remove-runtime-share-theme.md). P0.1 and P1.1 to P7.1, including Step 6b, are verified locally.

**Scope:** `packages/runtime`, its consumers, and the rules and docs that describe it. Out: changes in the Mezatonline repository, which adopts the packages after a release, visual changes, new features, database or API changes, commits, publishing.

**Starting point:** `main` at de092e754 with a large uncommitted naming refactor, including the chat split in `packages/runtime/src/chat`. That split has not been typechecked or tested since its imports were fixed. Read: every file under `packages/runtime/src`, its consumers, the manifests, and the [placement rules](../rules.yaml). Consumers were found by text search in tracked TypeScript files. Mezatonline (`../mezatonline`) was read only: it installs the published `@mystudio/*` packages and keeps near copies of `browser-storage`, `account-preference-session`, `theme-preferences` and `theme-storage`. It reserves a `userConfig` key but has no user store yet.

## Design

### Where things go

| Part | Consumers today | New owner |
| --- | --- | --- |
| `http`, `api`, `debounced` (about 1,000 lines) | None outside runtime | Delete |
| `useOutsideClick`, `useWindowSize`, `useCopyClipboard` | None | Delete |
| `notifications` | Both apps, Storybook, `trello` | `public-packages/ui/src/feedback/toast`, exported from `@mystudio/ui/toast` |
| `chat`, `storage/chat-storage.ts` | `assistant` | `packages/assistant/src/chat/state` |
| `storage/companion-storage.ts` | `assistant`, `devstudio` | `packages/assistant/src/companion`, exported from `@internal/assistant/companion` |
| `storage/draft-storage.ts` | `pageforge`, both apps | `packages/pageforge/src/drafts`, exported from `@internal/pageforge/drafts` |
| `browser-storage`, `account-preference-session` | Several here; near copies in Mezatonline | `public-packages/services/src/storage`, exported from `@mystudio/services/storage` |
| `user-config-store`, `user-storage`, `useUserStorageSync` | `devstudio`; wanted by both apps and Mezatonline | Generic `createUserStore` in `public-packages/services/src/user`, exported from `@mystudio/services/user`. Each app creates its own store |
| `studio/upload-hero-image.ts` | `devstudio` | `apps/devstudio/src/features/pageforge/portfolios/editor` |
| `studio/HeroImageUpload`, `studio/SectionLibrary` | `pageforge`, `devstudio` | `packages/pageforge/src/editor/portfolio/host` |
| `studio/AssistantActions` | `assistant`, `devstudio` | `packages/assistant/src/studio/ui` |
| Theme store, storage key, account session and a thin `ThemeProvider` | Both apps | Stay, grouped in `runtime/src/theme` |
| Applying theme preferences to the document, and `themeBootstrapScript` | Both apps; near copy in Mezatonline | `public-packages/ui/src/theme/document`, exported from `@mystudio/ui/theme/document` |
| `storage/theme-preferences.ts` | Both apps; generated copy in `ui`; near copy in Mezatonline | `ui`, exported from `@mystudio/ui/theme/appearance` |
| `local-storage` (MyStudio key names and version) | Several | Stay in `runtime/src/storage` |
| `CvLibrary`, `PortfolioActions`, `StudioRequest` | Several, no single owner | Stay in `runtime/src/studio` |
| `useIsMobile` | Both apps, `pageforge` | `public-packages/ui/src/hooks`, exported from `@mystudio/ui/is-mobile`; reuses `useMediaMatch` |

### Constraints

- **Saved browser data does not need migrating.** The owner confirmed on 2026-12-24 that the product is not in use yet. Key names and versions may change when that makes the code simpler. No compatibility code or key-lock test is needed. If real users arrive before this lands, revisit this.
- **`ui` stays free of `@internal/*`.** Notifications qualify because they are plain React state. Theme state does not: it needs browser storage and the account session. `ui` keeps `ThemeContext`, the theme views and the code that applies preferences to the page.
- **Shared code takes names, it does not contain them.** The public package receives the app name, version and event name from the host. MyStudio passes `mystudio` and Mezatonline passes `mezatonline`.
- **The user store is a display cache.** It holds id, name, email and avatar URL confirmed by the server. It never decides access.
- **One store per app.** `createUserStore({ name, version })` returns the store and its sync hook. Each app calls it once, so no app shares state with another.
- **The theme store stays per app.** Mezatonline uses `next-themes`, saved palettes and a snapshot script that MyStudio does not have. Share the storage helpers and the code that applies preferences; hosts pass their saved values and storage key.
- **Chat state is client code.** `@internal/assistant/chat` exports server code, so chat state must not be exported from it. Only `assistant` uses the state, so it needs no public export.
- **Theme needs two entries.** Server code reads the theme storage name. `@internal/runtime/theme` holds server-safe values and `@internal/runtime/theme/provider` holds the client provider and store.
- **No forwarding modules.** Each step moves the code, its tests, its exports and all callers together.

### Trade-offs

- `CvLibrary` stays because `devportfolio` uses it and does not depend on `assistant`. `PortfolioActions` needs a type from `@mystudio/services`, which `pageforge` does not depend on. `StudioRequest` is supplied by both Studio and Storybook.
- `@mystudio/services` is the home for storage and user state because `ui` expects its host to supply storage. It gains `zustand` as an optional peer, and `./storage` stays free of React.
- Only Studio uses the user store today. `devportfolio` can create one when it has a screen that needs it. Do not add an unused store there.
- `assistant` gains a `zustand` dependency from the catalog.
- `runtime` loses its `@internal/utils` and `@internal/config` dependencies. `trello` loses its `runtime` dependency.

## Steps

Each step leaves the repository passing and can be reviewed or reverted alone.

### Step 0: Clean baseline

**Paths:** `packages/runtime/src/chat`.

**Work:** Verify the current chat split. Format `verify-changeset.ts` and `boundaries.test.ts`, which fail lint today. The owner commits the naming refactor so moves show as clean renames.

**Accept when:** Typecheck, lint and unit tests pass and the tree is clean.

### Step 1: Delete unused hooks

**Paths:** `packages/runtime/src/{http,api,debounced,clipboard}`, `src/browser/{useOutsideClick,useWindowSize}.ts`, `src/index.ts`, `package.json`, `packages/trello/tsconfig.json`.

**Work:** Search again for each export, including docs and Storybook, then delete. Remove the `.`, `./http`, `./api`, `./debounced`, `./clipboard` and `./account-preference-session` exports, `main`, and the `@internal/utils` dependency.

**Accept when:** No reference remains, and typecheck, `pnpm check:exports` and `pnpm check:unused` report nothing new.

### Step 2: Notifications to UI

**Paths:** `public-packages/ui/src/feedback/toast/{notification-context.ts,ToastProvider.tsx,ToastProvider.test.tsx,index.ts}`; callers in both apps, `apps/storybook-app/.storybook/providers.tsx` and `packages/trello`.

**Work:** Move the provider, context and test. Keep one `useNotification`; runtime defines it twice today. Add a story showing the provider with `ToastViewport`. Drop `runtime` from `trello`. Add a minor changeset for `@mystudio/ui`.

**Accept when:** The moved test passes, including stable action identity, and toasts appear and close in Studio and Storybook.

### Step 3: Chat and companion to Assistant

**Paths:** `packages/assistant/src/chat/state`, `packages/assistant/src/companion/companion-storage.ts`; callers in `chat/ui`, `studio/ui`, `companion` and `apps/devstudio/src/components/page-shell/PageProviders.tsx`.

**Work:** Move the chat store, context, hooks, provider, `chatStorage` and tests. Move `companionStorage` and its test. Read keys and safe storage from runtime until step 4 moves safe storage.

**Accept when:** Moved tests pass, chat history and the pending prompt survive a reload, chats stay separate per portfolio and revision, and the companion keeps its position.

### Step 4: Shared storage and user state

**Paths:** `public-packages/services/src/storage/{browser-storage,account-preferences,index}.ts`, `public-packages/services/src/user/{user-store,index}.ts` with tests, `public-packages/services/package.json`, `apps/devstudio/src/features/account/user-store.ts`; callers in `packages/runtime`, `ProfileMenuClient.tsx` and `ProfileEditor.tsx`.

**Work:** Write tests with two different app names first. Move the safe local and session storage, versioned storage and account preference session. Make the version and event name arguments instead of imports. Turn the user store into `createUserStore`, which keeps the field cleanup and the sync hook. Bind it once in Studio. Add a minor changeset for `@mystudio/services`.

**Accept when:** Two stores with different names never read each other's data, blocked browser storage does not throw, and a different signed-in user replaces the cached one.

### Step 4b: Drafts to PageForge

**Paths:** `packages/pageforge/src/drafts`; callers in `ProfileMenuClient.tsx`, `ProfileEditor.tsx`, `usePageRecovery.ts`, `useDraftRecovery.ts` and devportfolio's `useDraft.ts`.

**Work:** Move `draftStorage` behind its own small export so the account menu does not load the editor.

**Accept when:** Drafts recover per user and portfolio, and signing out clears them.

### Step 5: Group theme state

**Paths:** `packages/runtime/src/theme`, `public-packages/ui/src/theme/{model/preferences.ts,appearance/index.ts}`; `public-packages/devtools/mystudio/configs/{knip.json,.jscpd.json}`, `repo-cli.json`, `DESIGN.md`, `docs/reference/shared-packages.md`.

**Work:** Make `ui` the owner of `theme-preferences`. It already holds a generated copy in `theme/model/preferences.ts`, so export that from `@mystudio/ui/theme/appearance`, delete the runtime source and remove its sync, `knip` and `jscpd` entries. Add a changeset for `@mystudio/ui`. Then combine `user/ThemeProvider.tsx`, `user/theme-store.ts`, `storage/theme-storage.ts` and their tests, and add the two entries.

**Accept when:** Both apps build, the saved theme applies before first paint with no flash, and account theme sync still works.

### Step 6: Studio contexts

**Paths:** `packages/pageforge/src/editor/portfolio/host`, `packages/assistant/src/studio/ui`, `apps/devstudio/src/features/pageforge/portfolios/editor`, `apps/devportfolio/src/providers/PageProviders.tsx`.

**Work:** Move `HeroImageUpload` and `SectionLibrary` to `pageforge`, `AssistantActions` to `assistant` and `uploadHeroImage` to Studio. Remove devportfolio's `StudioRequestProvider`, which nothing reads. Drop `@internal/config` from runtime.

**Accept when:** Hero upload still rejects wrong types and oversized files, section templates save, and assistant actions still go through the same server checks.

### Step 6b: Theme application to UI

`@mystudio/ui` applies themes to the page. `@internal/runtime` only saves them for MyStudio.

**Paths:** `public-packages/ui/src/{hooks,theme/document}`, `public-packages/ui/package.json`, `packages/runtime/src/{browser,theme}`; callers in `PortfolioEditor.tsx`, `ProfileEditor.tsx`, `ResponsivePortfolioPreview.tsx`, `PageLayout.tsx`, `page-shell/types.ts` and `account-theme.ts`.

**Work:** Write tests for the current behavior first. Move `useIsMobile` to `ui`, reusing `useMediaMatch`, and remove `@internal/runtime/browser`. Move the code that applies preferences to the document from `ThemeProvider.tsx` to `ui`: attributes, presets, aliases, scale, companion color and restoring defaults. Move `themeBootstrapScript` to the same server-safe path with the storage key and version as arguments. The theme store, storage key, account session and a thin `ThemeProvider` stay in runtime. `ui` imports no `@internal/*`, `@mystudio/services` or `zustand`, contains no app name or storage key, and uses its own portfolio theme list. The API must also suit Mezatonline's `applyDocumentTheme`, without its palettes or `next-themes`.

**Accept when:** The saved theme applies before first paint, and system mode, route defaults, reset, account sync and tab sync behave as before. Both apps build.

### Step 7: Rules and docs

**Paths:** `.agents/rules.yaml`, `.agents/skills/repo-development/workflows/runtime.md`, `.agents/skills/repo-ui/references/map.md`, `docs/{architecture,conventions}.md`, `packages/runtime/catalog.guide.md`, the READMEs of `assistant`, `pageforge`, `trello` and the root.

**Work:** Replace "keep shared hooks, contexts and stores together in runtime" with: state lives with its feature; generic state that other projects need goes to a public package; use runtime only for MyStudio browser state with no single owner. Regenerate `AGENTS.md` and the catalogs.

**Accept when:** `check:agents`, `check:catalogs`, `check:docs`, `check:links` and `check:skills` pass and no guide names a removed path.

### Step 8: Mezatonline adoption

**Paths:** Separate work in `../mezatonline`: `src/runtime/storage/{browser-storage,account-preference-session}.ts` and their callers.

**Work:** After the owner publishes `@mystudio/services`, update it there, replace the two copies and pass the `mezatonline` name. Add `createUserStore` when a screen needs it.

**Accept when:** Mezatonline's own checks pass, and theme and account preferences still save and reload.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Per step | `pnpm exec vitest run --project <workspace-name> <file>` for moved tests, then `pnpm typecheck` | Not run |
| Boundaries | `pnpm check:exports`, `pnpm check:imports`, `pnpm check:unused` | Not run |
| Naming | `pnpm exec devtools check-conventions --errors` | Not run |
| Stories | `pnpm test:storybook <file>` for toast, chat and companion | Not run |
| Builds | `pnpm build:devstudio`, `pnpm build:devportfolio` after steps 2 to 6 | Not run |
| Browser flows | `pnpm test:e2e:devstudio` with the theme preference, section library and portfolio type specs; `pnpm test:e2e:devportfolio` | Not run |
| Reload | Save a theme, draft and chat, then reload each one | Not run |
| Full check | `pnpm verify` at the end; `pnpm verify:full` before a PR | Not run |

No feature changes, so the manual testing guide needs edits only where it names a moved path.

## Risk and rollback

| Risk | Control |
| --- | --- |
| A public API that only fits MyStudio | Test with two app names; review it against the Mezatonline copies before publishing |
| One user's cached data shown to another | Keep the user, portfolio and revision parts of each key; keep the existing tests |
| Client code pulled into server pages | Separate theme entries; build both apps |
| Studio pages load more code through `@internal/assistant/companion` | Compare build output before and after step 3; add a dedicated export if it grows |
| Two copies of a React context | No forwarding modules; one export per context |

Revert the commit for a step to undo it. Nothing touches the database. Commits, the PR and publishing `@mystudio/ui` or `@mystudio/services` each need the owner's approval.

## Execution checklist

- [x] **P0.1** Verify the chat split and clear the two existing lint errors.
- [ ] **P0.2** Owner commits the current naming refactor.
- [x] **P1.1** Delete the unused fetch, clipboard and browser hooks and their exports.
- [x] **P2.1** Move notifications to `@mystudio/ui/toast` with the test, story and changeset.
- [x] **P2.2** Update all notification callers and drop runtime from `trello`.
- [x] **P3.1** Move chat state and `chatStorage` to `assistant`.
- [x] **P3.2** Move `companionStorage` to `assistant` and compare build output.
- [x] **P4.1** Move browser storage and account preferences to `@mystudio/services/storage`.
- [x] **P4.2** Add `createUserStore` to `@mystudio/services/user`, bind it in Studio and add the changeset.
- [x] **P4.3** Move `draftStorage` to `@internal/pageforge/drafts`.
- [x] **P5.1** Group theme state behind the two runtime entries, with preference cleanup owned by `ui`.
- [x] **P6.1** Move `HeroImageUpload` and `SectionLibrary` to `pageforge`, and `uploadHeroImage` to Studio.
- [x] **P6.2** Move `AssistantActions` to `assistant` and remove the unread devportfolio provider.
- [x] **P6.3** Move `useIsMobile` to `@mystudio/ui/is-mobile` and remove `@internal/runtime/browser`.
- [x] **P6.4** Move document theme application to `@mystudio/ui/theme/document`, keeping a thin `ThemeProvider` in runtime.
- [x] **P6.5** Move `themeBootstrapScript` to `@mystudio/ui/theme/document` with the storage key and version as arguments.
- [x] **P7.1** Update rules, skills, docs, catalogs and `AGENTS.md`.
- [ ] **P7.2** Run the verification table and record each result. Superseded by the new plan's final checks ([plan](2026-12-24-remove-runtime-share-theme.md)).
- [ ] **P8.1** After publishing, replace the Mezatonline copies in its own repository. Superseded by the new plan's final checks ([plan](2026-12-24-remove-runtime-share-theme.md)).

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P0.1 | Local 2026-12-24, Node 26.13.1: runtime chat tests 3/3; test:unit 3623 passed, 4 skipped; typecheck --force 14/14 uncached; lint exit 0 after formatting verify-changeset.ts and boundaries.test.ts; check:exports and check:imports exit 0; check-conventions 0 errors. Builds, stories, browser tests not run. |
| P1.1 | Local 2026-12-24: no references to deleted exports; typecheck 14/14; check:exports and check:imports exit 0; check:unused fell 496 to 448 exports, 273 to 248 types, same 2 files (fails before and after); runtime tests 20/20 and tsdown build pass. tsdown entry now src/*/index.ts. |
| P2.1 | Local 2026-12-24: moved provider test passes (stable action identity); toast stories 13/13 in Chromium with a new ToastProvider story; ui build keeps 'use client' on notification-context; changeset quiet-pans-notify.md (minor). |
| P2.2 | Local 2026-12-24: callers use @mystudio/ui/toast; trello has no runtime dependency; trello tests 12/12; typecheck, lint, check:exports, check:imports pass; both apps build; testimonial e2e shows and dismisses the Studio toast (desktop; mobile skips). Needed config export casing fix (React.tsx). |
| P3.1 | Local 2026-12-24: state in assistant/src/chat/state, not exported from the server chat entry; assistant, runtime, devstudio tests 797/797; chat/companion stories 20/20; e2e portfolio/chat history survives reload; temporary e2e: pending prompt survives the page load (desktop, mobile), then removed. Per portfolio/revision isolation tests pass. |
| P3.2 | Local 2026-12-24: companionStorage exported from @internal/assistant/companion; companion e2e (position survives reload and account change) and chat specs 26/26; client JS+CSS 5469367 to 5430067 bytes, so no dedicated export; typecheck, lint, exports, imports, both builds pass. |
| P4.1 | Local 2026-12-24: @mystudio/services/storage with tests written first; blocked storage does not throw; version and event name are arguments; storybook-app local-draft caller (missing from plan) moved too; services build, typecheck, lint, exports, imports pass. |
| P4.2 | Local 2026-12-24: createUserStore tests (two names isolated, other user replaces cache, blocked storage) pass; bound once in Studio; changeset tidy-lions-store.md; e2e 36/38: the 2 theme-preferences font failures predate this plan (data-platform mydevstudio vs CSS mystudio) and pass 10/10 with that attribute corrected, then reverted. |
| P4.3 | Local 2026-12-24: draftStorage in @internal/pageforge/drafts; new test (per user and portfolio, sign-out clear) failed before the move, then passed; draft, recovery and useDraft tests 66/66, account menu and editor 7/7; typecheck, lint, imports pass. check:exports fails only on ui ./seo from a separate unfinished edit. |
| P5.1 | Local 2026-12-24: entries theme and theme/provider; ui owns preferences; typecheck and tests clean except an outside ui/seo move; both apps build; theme and companion e2e 26 pass, 2 known font failures (devstudio run with ui/seo exports shimmed, then reverted). ui/theme/appearance now points to theme/model/index.ts. |
| P6.1 | Local 2026-12-24: moved to pageforge/portfolio/host and Studio; new uploadHeroImage rejection test passes; section template tests pass; both apps build (devstudio with ui/seo exports temporarily shimmed). Remaining e2e section-library failure and a flaky New Section story also occur on the pre-plan code. |
| P6.2 | Local 2026-12-24: AssistantActions exported from @internal/assistant/studio/ui; devportfolio provider removed; server action code unchanged; assistant-tools and studio-chat e2e pass; the cv-versions e2e failure also occurs on the pre-plan code; tests 1410/1412, the 2 failures from an outside ui/seo move. |
| P7.1 | Local 2026-12-24: rules, skills, docs, READMEs, catalogs and AGENTS.md updated; check:agents, check:catalogs, check:docs, check:links, check:skills, check:design and lint exit 0; no guide names a removed runtime path. |
| P6.3 | Local 2026-12-24: @mystudio/ui/is-mobile reuses useMediaMatch; runtime/browser removed; breakpoint and server tests pass; devportfolio e2e 8/8, both apps build. Difference: a client-only mount is correct on its first render instead of false then true. |
| P6.4 | Local 2026-12-24: ThemeProvider tests written first, 10/10 before and unchanged after the move; ui/theme/document applies to the page; stories 66/66; theme e2e 46 pass, 2 known font failures (ui/seo exports shimmed, then reverted). Mezatonline must set data-brand itself for brand-only palettes. |
| P6.5 | Local 2026-12-24: themeBootstrapScript takes storageKey and version; its output for MyStudio's values was byte-identical to before the move; new host-key, account, restore and blocked-storage tests pass; typecheck and check:exports exit 0 only with the outside ui/seo exports shimmed. |
