# Align @mydevstudio/ui with Figma and lock approved families

**Goal** — A designer can insert an approved component and a developer can follow its Dev Mode link to the matching React implementation, reproduce its states in Storybook and trust its behavior in Studio.

**Status** — P4.1 is complete for the agreed non-icon scope. [PR #269](https://github.com/yusufyilmz/mydevstudio/pull/269) contains the package move and local snippet repairs. Wait for the owner to merge before publishing Code Connect. Keep the native library editable and unchanged. Dev Mode verification and locks remain open.

**Scope** — The [Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?node-id=1174-1041), [shared UI](../../public-packages/ui/README.md), Storybook and Code Connect. Keep the Google sign-in panel local. Leave templates, QA, compatibility masters and unfinished work outside the approved set. The [package release plan](2026-12-20-npm-package-release.md) owns npm separately.

## Starting point on 20 December 2026

Local `main` at `560d2902` has uncommitted changes. The last inspected GitHub revision still used `packages/ui`. Refresh the remote revision before trusting source links. Preserve staged and unstaged work.

| Evidence | What it establishes |
| --- | --- |
| [Directory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?node-id=1430-47819) and [index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?node-id=1840-903) | 71 original masters moved into 53 folders. All 71 index links and 84 sampled instance references resolved. The 69 excluded masters stayed on working pages. |
| Local mappings | 226 passed the Code Connect dry run. 222 target the library page, including 14 icon examples. Four target compatibility masters elsewhere. Remote snippet correctness needs separate evidence. |
| Remaining coverage | The page had 1,130 masters including 876 icons. Of 254 other masters, 208 had local mappings. Classify the remaining 46 individually before adding any mapping. Recount after concurrent edits. |
| Publication | MenuItem, DatePicker and ProfileMenu were published in Figma before the move. The [DisclosureItem template](../../public-packages/ui/src/collections/disclosure-item/DisclosureItem.figma.ts) passed 29 actual local variant previews. Confirm what Dev Mode currently serves. |

## Steps

### 1. Preserve the completed move

Use the original master ID and key to match records across renames. Keep variant and property IDs, public subpaths, story IDs, links and overrides. The pre-move recovery version is `2435003701561412646`. It is a recovery point, never a substitute for a confirmed publication.

| Batch | Moved masters | Work to verify |
| --- | --: | --- |
| [Socials](2026-12-12-ui-socials.md) | 9 | Unread, loading, message and comment states, keyboard actions and mobile threads |
| Planning and Chat | 17 + 19 | Calendar navigation, board movement, focus, typing, motion and recovery |
| [Editors](2026-12-12-ui-editors.md), Theme, Navigation, Layout and Displays | 7 + 5 + 2 + 2 + 1 | Picker reset, preview, toolbar, responsive layout and theme isolation |
| [Sections](2026-12-12-ui-sections.md) | 9 | Reusable shells, slots, headings, styles and a real PageForge consumer |
| [Existing library](2026-12-12-ui-design-library.md) | Separate inventory | Reuse current evidence. Resolve gaps by family, including the 46 without direct mappings. |

### 2. Establish a fast comparison and a real source link

1. Confirm `git remote get-url origin`, the target branch and the merged revision. The [manifest](../../public-packages/ui/package.json) names `yusufyilmz/mydevstudio` while the checkout uses `yusufyilmz/devhub-showcase`. Check redirects and the URL Dev Mode actually opens. Resolve any mismatch with the owner. Verify that `public-packages/ui/src` exists at the target revision before a family can be locked.
2. Compare the current Figma draft with the local checkout now. In parallel, pin the previous and current **Components published** versions by ID, label and date for the [release comparison](../../public-packages/devtools/README.md#figma-release-comparison). Keep the draft and published evidence separate.
3. For a quick check, set `FROM` and `TO` to those verified IDs and run the ActivityItem command below. The [diff implementation](../../public-packages/devtools/figma/diff.ts) reads each of [six configured pages](../../repo-cli.json) twice in sequence. A focused master normally takes two node requests. Oversized, timed out or truncated responses now fall back to ordered child requests at the same pin. Reserve the full comparison for release review and use matching saved snapshots for repeats.
4. If history returns 403, verify `file_versions:read` or pass both pins with `file_content:read`. Without pins, mark release history **Blocked** and continue draft checks. Never store tokens or private snapshots in Git. For moved, added or removed masters, check both source and destination pages.

### 3. Prove one family, then review the remaining batches

Use the [family register](../../public-packages/ui/docs/figma/ui-migration-register.csv) as a starting point. For each ID, record the Figma path, package export, source, story, consumer, mapping, evidence and decision. Classify shared exports, nested helpers, compositions, compatibility and work in progress. Keep one owner for each reusable family. Check icons in their consumers.

Start with [ActivityItem](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?node-id=709-5420), its [React source](../../public-packages/ui/src/socials/activity/ActivityItem.tsx), [story](../../public-packages/ui/src/socials/activity/Activity.stories.tsx), [test](../../public-packages/ui/src/socials/activity/ActivityItem.test.tsx) and [batch mapping](../../public-packages/ui/src/socials/activity/Activity.figma.batch.json). Check read and unread states, the accessible unread label, missing images, long text and the loading row in a customized consumer. Finish all nine Socials masters before scaling up.

- Compare [variables and aliases](../skills/design-director/workflows/variable-migration.md) independently of the component diff. Trace WEB names to [CSS tokens](../../public-packages/ui/src/styles/tokens/index.css), computed values and consumers. Check Light, Dark, Winter and Royal Indigo, scoped overrides and reset. Mark historical variable changes **Not verified** if snapshots are missing.
- Match content, fonts, state and density at 375, 768 and 1440 px where relevant. Check 320 px stress cases, text zoom, wrapping, keyboard, touch, focus, contrast, screen-reader names, effects and reduced motion. Compare actual interactions with [approved behavior](../skills/design-director/workflows/design-code-review.md).
- Preserve better code behavior, including the searchable picker and focus restoration. Correct fixture drift first. For substantial design or API differences, document the user impact, options and recommendation before changing the owner. Reproduce each confirmed defect in a failing test, apply the smallest approved fix and repeat the same comparison.
- Run independent read-only reviews in parallel when useful. Use one writer per shared foundation and one Figma writer. Follow the [UI prerequisites](../../AGENTS.md#storybook) before visual edits.

### 4. Verify the connection and release only approved changes

Validate the [React configuration](../../figma.config.json) against the [Code Connect workflow](../../public-packages/ui/docs/storybook.md#code-connect-migration). Preview real variants, custom text, slots and nested instances. Check valid JSX, public imports, defaults and state. Recheck both RevealCard cases in DisclosureItem. A generated combination may represent a state that does not exist in Figma.

After separate approval for each release, confirm the merged Git revision, publish only reviewed native changes if needed, then publish only the reviewed Code Connect mappings that need updating. Inspect the selection and dry run first. Keep unrelated pending items and Google sign-in out. In Dev Mode, open the real source and Storybook links, verify the snippet against the selected instance and check an existing customized consumer after accepting the update.

### 5. Lock approved sections and keep them maintainable

A family is ready when its identity, visual review, browser behavior, tokens, consumer and live Code Connect evidence all pass. For a helper without a public mapping, record the approved owner and verify its parent. Unresolved or unavailable evidence keeps only the affected scope open.

After explicit approval, save a named version. Lock the smallest verified Figma family section. Lock a folder only when every child qualifies. Keep working pages, mixed groups, the directory and examples editable. Confirm the lock on readback and test insertion, variant changes, overrides and navigation in a consumer. A canvas lock guards against accidental edits. It does not change access permissions.

Record the master and section IDs, Figma version, Git SHA, story, verified mappings, exceptions, owner and date. For future changes, unlock only the affected scope, rerun its checks, review any release, then relock. Reopen dependent families when a shared token or primitive changes.

## Review findings on 20 December 2026

### Source and coverage

GitHub resolves both repository names to [mydevstudio](https://github.com/yusufyilmz/mydevstudio). The [existing Activity source](https://github.com/yusufyilmz/mydevstudio/blob/560d29026f928fe85e31479db2b660af6c89ee5c/packages/ui/src/socials/activity/ActivityItem.tsx) opens. The new path returned 404 on main. Wait for the shared package move to merge before treating generated source links as live.

Of 46 non-icon masters without templates, 21 belong to parent compositions and 21 are reference assets. Keep NavigatorItem with Navigator. Decide whether to reintroduce LogoCloud and its tile. Resolve LoginScreen against SiteLoginScreen and LoginPanel before mapping it. Keep the four compatibility links for SectionHeader, SectionCard, RadioGroupItem and MediaFigure. Keep Google sign-in local.

### Component releases

The [earlier release](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?version-id=2434989643580343081) and [later release](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?version-id=2435022041047575931) were both labeled Components published. Each of the six pages was checked at both pins. Of 1,199 families on each side, 21 changed across 183 layer records and none were added or removed. The count covers all six configured pages. The current directory inventory covers the library page alone.

The definition changes removed Label from DisclosureItem, Show agenda and Footer summary from DatePicker, Label and Icon from MenuItem, and Avatar, Name and Handle from ProfileMenu. Preserve working React props and follow the actual exposed instance properties. Other deltas include nested instance values and small geometry changes. Curriculum 1022:9105, SplitLayout 2542:1390 and the message lifecycle review 3924:15294 lack exact register matches. Keep the review sample outside the release.

### Visual and browser review

- **Foundations.** All 236 Winter and Royal Indigo values in the 59-role contract match the draft. The broader 131 roles across six configurations produced 557 exact matches, 15 rounding differences, 14 equally transparent results, 158 larger differences, 36 unresolved generic expressions and six missing WEB expressions. Of the larger differences, 57 trace to elevation colors. Keep the theme-aware companion, current shadows and working footer until reviewed. The dormant Royal Indigo light footer pair has 1.08 to 1 contrast. The rendered footer uses page colors and passed. Resolve the missing emphasized easing reference before using it. Historical variable changes remain unverified because REST variables were unavailable.
- **Socials.** The nine draft screenshots and browser fixtures differ in avatar content, loading width, mobile comment actions and optional composer controls. Keep the accessible unread state, keyboard handling and responsive layout. Match fixture content before visual approval. The Activity title now wraps long filenames and its comparison stories fit small screens.
- **Planning and Chat.** Checked all 36 families with 53 of 235 native states sampled in the browser. The Stop control no longer submits the same message again. A move to the edge of a list now returns focus to the handle when the move button becomes disabled. The browser rerun covered Enter, click and touch for each regression. Review 31 inconclusive contrast scans and enlarged text separately. At 375 px the wide calendar can truncate an event to a single character. Check the signed-in host before switching to the compact month.
- **Editors and related categories.** Measured all 83 frames at their native parent widths. Six matched both dimensions within 1 px. Contents and wrappers vary. EditorToolbar 1336:24180 uses two rows at 1160 px, 98 px tall against 58 in Figma. Decide whether to retain a dedicated page row. Preserve picker search, reset and focus restoration. Check six enlarged-text cases including AppearanceDialog and SortableList at 320 px.
- **Sections and core.** Tested all 92 section variants locally. ContentGroup 2571:3376 now emits the Masonry layout. PageForge body text wraps and the SectionBackground presets fit phone widths. Review the separate narrow fixture at doubled text, Label and TextField fixtures, and the open menus at 775:12541 and 2671:4843 with assistive technology before approving them.

### Code Connect and release decisions

The local fixes use exposed property names, correct the Input source casing and props, drop the unsupported SortableList status prop and escape card content. A custom title with embedded quotes caused invalid JSX in both DisclosureItem and Card. Both previews now pass with quotes, braces and markup in text. The migration register is unchanged. Previewed 1,550 real variant or standalone IDs from 208 mapped non-icon library masters using temporary copies with only the target IDs changed. The initial pass rendered 1,479. After the nested fixes, reran the 406 affected IDs. Combined with unchanged results, all 1,550 rendered. That pass left 142 examples with unresolved children, including 87 with slot warnings.

The 71 failures came from published child templates reading internal property IDs. They affected PageHeading (39), DrawerContent (16), Tooltip (11), NavigationMenu (2), ActionGroup (2) and CollectionCard (1). When a known child reports that exact error, the parent can use the same local renderer as the standalone child. Healthy snippets and unknown swaps retain their own templates. CollectionCard now renders its media, status and two slotted buttons. The compatibility SectionCard 2537:1527 also reuses the local Card renderer to quote text correctly. No publication was needed.

All 76 real variants of those six families plus the compatibility example passed JSX typechecking against local exports. None of the 76 reported unresolved instances. The 330 standalone child variants rendered. Two nested regression tests and 122 focused UI tests passed. Scoped Biome, the final quick check, documentation and link checks passed.

All 40 Socials snippets match live imports, sources and examples. All 29 DisclosureItem previews work locally, including the two reveal states at 3368:37795 and 3368:37809. All 29 live examples still contain a property error.

The slot follow-up rechecked 258 real IDs from 27 families, including all 87 affected examples and all 29 DisclosureItem examples. All rendered. The 87 slot examples passed content checks and JSX typechecking against local exports with the host apply, edit and discard callbacks declared. The combined 1,550 examples now have 56 icon-only warnings, including the EmptyState symbol. Icons are outside this release. The Carousel examples use visible card content and project captions where Figma exposes no media source. Tabs shows the selected panel.

After the owner merges, confirm the source links on main. Repeat the dry run for the approved mappings and publish only that selection. Exclude icons, compatibility-only targets and Google sign-in. Retest the parents and inspect real Dev Mode links and a customized instance before proposing a named version or lock. Hold the full publish command.

## Verification

| Check | Command or procedure | Result on 20 December |
| --- | --- | --- |
| Focused comparison | `pnpm figma:diff --from "$FROM" --to "$TO" --node 709:5420` | One master per side, no changes |
| Full comparison | `pnpm figma:diff --from "$FROM" --to "$TO"` | Original full run failed. Pinned smaller live reads completed. A separate CLI replay with forced truncated parents matched every change. The full unmocked command was not rerun. |
| Mappings | `pnpm figma:parse` and `pnpm figma:check` | 226 passed initially. The follow-up parsed and dry-ran 212 non-icon mappings, including four compatibility targets for validation only. |
| Preview | `pnpm figma:preview`, Activity batch with `--all` and actual variant targets | All 226 default previews passed initially. All 212 non-icon defaults passed again after the slot repairs. |
| Browser | `pnpm storybook` and the [comparison guide](../../public-packages/ui/tools/design-library.md#match-the-story-to-the-reference) | Targeted local Chromium checks and consumer results above. Human review remains open. |
| Tests | `pnpm exec vitest run --project @mydevstudio/ui` and focused devtools tests | 1,042 UI and 23 Figma tests passed. devtools build, affected typechecks and template typecheck passed. |
| Workspace | `pnpm check:quick`, `pnpm check:docs`, `pnpm check:links` and `pnpm verify` | Initial quick checks, docs, links and both devtools and Storybook builds passed. The follow-up resolved the original test failures below. |
| Release and lock | Dev Mode readback, publication, consumer smoke test and lock readback | Pending merge, selection and approval |

### Remaining verification limits

- The two test environments now supply NODE_ENV. The CLI, duplicate scanner and paused package workflow tests reflect the current workspace. All 19 targeted tests passed. Knip now checks Code Connect entry points and accounts for its virtual Figma module and the two CLI tools invoked by devtools.
- All six nested and slot regression tests passed. The strict template typecheck and link checks passed. See the [PR](https://github.com/yusufyilmz/mydevstudio/pull/269) for the latest full workspace run.
- P4.2 through P5.2 remain pending. No new native edits, publication, version save, locks or post-lock checks were performed. Reconfirm current main, check scoped dry-run output and verify the actual Dev Mode source and Storybook links before release approval.

## Risk and rollback

Keep release and lock decisions independent. If a link, override or behavior regresses, stop expanding that batch. Unlock only the affected section, recover its recorded settings and retest. For a published regression, prepare a scoped correction for approval. Preserve concurrent edits and avoid restoring the entire file.

## Execution checklist

- [x] **P1.1** Confirm the 71 original masters are in the 53 expected folders and the source pages retain excluded work.
- [x] **P1.2** Verify local mapping parsing and dry-run validation after the move.
- [x] **P2.1** Confirm the source repository and branch, verify a live source URL and record any pending merge.
- [x] **P2.2** Pin the release pair and record the focused comparison or the specific blocker.
- [x] **P2.3** Reconcile the package and Figma inventories, including the 46 candidates and four compatibility targets.
- [x] **P3.1** Verify shared tokens, effects and theme isolation independently.
- [x] **P3.2** Complete the nine Socials reviews and verify a customized consumer.
- [x] **P3.3** Review Planning and Chat, then Editors and its four related categories.
- [x] **P3.4** Review Sections and remaining existing library families. Record unresolved decisions by ID.
- [x] **P4.1** Validate real non-icon snippets, including DisclosureItem, and finish the full release comparison.
- [ ] **P4.2** Confirm the merged revision, review the exact release selection and complete authorized publications.
- [ ] **P4.3** Verify Dev Mode source links, imports, rendered snippets, Storybook links and consumer updates.
- [ ] **P5.1** Save a recovery point and lock approved sections only, beginning with Socials.
- [ ] **P5.2** Verify insertion, overrides and navigation after locking. Record the approved baseline and maintenance owner.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | 20 Dec 2026 Figma readback on 1174:1041 found all 71 originals across 53 subfolders and nine categories. Keys, variant and binding checks matched. All 84 sampled references resolved and 69 excluded masters remained on their source pages. |
| P1.2 | 20 Dec 2026 local parse returned 226 mappings. After the native move, pnpm figma:check passed on retry for all 226. A separate direct dry run also passed. Dev Mode verification is still open. |
| P2.1 | Both GitHub repository names resolve to yusufyilmz/mydevstudio on main at 560d29026f928fe85e31479db2b660af6c89ee5c. The ActivityItem source opened under packages/ui. The public-packages/ui path returned 404. The move is pending merge. |
| P2.2 | Components published on 20 Dec 2026 at 10:43:01 UTC (2434989643580343081) and 11:05:19 UTC (2435022041047575931). The pinned 709:5420 CLI comparison read one master on each side and found no changes. |
| P2.3 | 1,130 library masters include 876 icons, 208 other mapped masters and 46 individually classified exceptions. Checked 239 subpaths, four compatibility targets and all 226 parsed associations. The register still lacks nine exact Section IDs and two composition template paths. |
| P3.1 | Verified the current 59 WEB expressions and all 236 Winter and Royal Indigo values. Ran 151 tests, 36 theme-mode pairs at four widths, scoped reset, portal and 30 consumer renders. The wider 786 comparisons include 158 larger deltas. Historical variable changes remain unverified. |
| P3.2 | Nine native Socials references, 40 live snippets matching local examples and imports, 49 unit tests, 62 Storybook checks, 212 renders, 72 axe scans and 11 interaction checks including a customized Fitness reminder. Reproduced and fixed Activity title and loading list overflow. Visual approval remains open. |
| P3.3 | Reviewed 17 Planning and 19 Chat masters with 53 of 235 browser states sampled. 146 unit, eight consumer and 164 Storybook checks. Reproduced cancellation and focus loss, fixed both and reran six input cases. Reviewed 17 Editors and related masters at 83 native widths with 56 unit and 95 Storybook checks. Enlarged text, contrast, toolbar layout and mobile calendar decisions remain open. |
| P3.4 | Recorded decisions by ID for nine moved Sections and 183 existing non-icon masters. Checked 92 Section variants and 133 representative core stories. 754 unit tests plus 68 Section or consumer and 210 core stories passed. Verified phone reflow in 48 renders. The open menus, enlarged text, four ownership decisions and incomplete nested examples remain under review. |
| P4.1 | Compared all six pages at both published versions using scoped reads. The combined 1,550 local previews rendered. The latest 258 verified IDs include all 29 DisclosureItem cases and all 87 corrected slot examples. Only excluded icon warnings remain. |
