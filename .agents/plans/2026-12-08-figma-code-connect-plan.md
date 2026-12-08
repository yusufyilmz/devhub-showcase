# MyDevStudio React parity and Figma Code Connect plan

**December 8, 2026.** This queue owns React implementation parity, eligible mapping inventory, configuration, local validation and separately authorized publication. Use approved Figma masters and current React contracts. Send visual, token or master ownership decisions to [the Design Library plan](2026-12-08-figma-design-library-plan.md). A native design approval, passing parser and successful publishing each have separate acceptance evidence.

## Checkout and configuration

The accessible checkout was `devhub-showcase` on `main` at `cdae9d3a` plus local work. Apply the root `AGENTS.md` and scoped rules, including `apps/my-dev-studio/AGENTS.md` for app paths. Use the repository lookup skill and targeted UI, Studio, Storybook and section references. Resolve exports against package manifests and source declarations. Shared UI includes Chat presentation in `packages/ui/src/chat`. Routes and app-owned views/services remain in the app. Check actual owners for assistant behavior, Calendar, Trello and section renderers.

The local configs and mapping relocation differ from the committed snapshot and older colocated mapping plan. Current parserless `.figma.ts` files use `figma.code` and name the real implementation path and public import. Follow the current checkout when executing. Resolve any intentional path-convention change before moving files again.

| Config | Current selection |
| --- | --- |
| `figma.config.json` | Includes `code-connect/templates/**/*.figma.ts` and excludes `code-connect/templates/**/*.shadcn.figma.ts`. |
| `figma.shadcn.config.json` | Includes `code-connect/templates/**/*.shadcn.figma.ts`, including categories beyond `core/`. |

Both configs use React/JSX. Keep their matches disjoint. Change a glob only when an approved mapping owner requires it. Preserve valid IDs, labels, source links and snippet behavior. Confirm each source/export and target master before changing a mapping.

## Validation commands

Run from the selected checkout with `.nvmrc` Node and the installed CLI. Verify the CLI flags against the installed version. Local parsing uses `--skip-update-check` and requires no token. The authenticated commands are future gates for authorized execution.

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:parse
pnpm exec figma connect publish --dry-run --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:check
```

Keep parser output temporary and inspect counts or scoped excerpts. The existing `pnpm figma:publish` and `pnpm figma:shadcn:publish` scripts perform actual publication. [Figma CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/)

## Evidence and handoff

Keep one dated Markdown row per active family or screen group. Open only the selected family and immediate dependencies. Record native approval, React/browser/story checks, local parse, authenticated dry-run and publication/Dev Mode readback independently. Use the same handoff in either direction and transfer only the row needed by the receiving queue.

`Date | family/owner | canonical Figma file/node/key or gap + version | accepted variants/props/layouts | source/export or gap | observed check + evidence link | verdict/blocker | receiving owner/next action`

## Preserved evidence and sources

- **December 8 local validation.** Figma CLI 2.1.1 strict-parsed 145 custom and 24 shadcn records without authentication. All 169 target nodes were distinct, the React label was present on every record, and all 169 reported source paths resolved in the checkout. This checks local definitions only. Public-export types, snippet behavior, authenticated dry-runs and Dev Mode remain separate gates.
- **December 7 checkpoints.** The earlier audit recorded 387 active masters or sets, 59 archived records, 877 tracked icons and 212 new rows awaiting disposition. Historical validation recorded 281 named snippet references and older live paths for Button, StudioButton and CTABlock. After repairing duplicate Chat story IDs, Chromium passed 85 tests across 18 files. The determinate Progress repair had 55 targeted tests across 14 files and a passing Chromium story. The StudioButton loader fix still needed its final browser rerun. Rerun affected checks against the current source. Earlier `671` public declarations and `83/671` structural lower bound belong to a prior denominator. Use the archived evidence on demand. [Unified plan and prior results](https://github.com/yusufyilmz/devhub-showcase/blob/cdae9d3a4f737f5708edbf23207ea2a35b9cfe70/.agents/plans/2026-12-07-figma-library-react-code-connect.md)
- **Local provenance.** The three named plans were readable. The untracked `.agents/plans/2026-12-08-implementation-final-plan.md` supplied the December 8 pilot and open-gate summary. The local staged mapping/template configuration supplied the current globs. Historical repository plans and audit references remain evidence sources. The two new plans are the active queues for this Figma/Code Connect scope.

## Execution checklist

- [ ] **P2.1** **Refresh eligible inventory for the selected family.** In both directions, resolve canonical active Figma masters or sets, publication state and exact properties, and unique public source-owned React exports, props, usages and stories. Classify each reviewed entry as `confirmed`, `React gap`, `Figma gap`, `mapping gap`, `ambiguous`, `excluded` or `blocked`. Record exact file/node/key, owner, public import, story and reason. Exclude archives, examples, arbitrary full-page frames, nested instances that lack an independent public contract, decorative assets, nonvisual providers/utilities and vendor passthroughs without a distinct contract. A canonical reusable master discovered on a page can qualify after owner and contract are confirmed. Count eligible masters, eligible exports, local records, published mappings and verified variant coverage separately. Revisit the older 212 inventory rows only in relevant batches. Document and review the batch findings before changing code or authoring templates. Refresh after moves or duplicate cleanup.
- [ ] **P2.2** **Close the Actions and Progress pilot.** Inspect the resolved Button master and icon-only specimen `118:411`, StudioButton loading `118:880` and determinate Progress across Figma, source, story and a real browser. Verify nested icon visibility and accessible naming, the 16 px loader, Progress at 0/custom max/complete/indeterminate, keyboard/accessibility behavior and caller defaults. Review existing `Button`, `StudioButton` and `CTABlock` source links. Keep stale live paths open until authorized Dev Mode readback.
- [ ] **P2.3** **Reconcile React by dependency.** After the pilot, close relevant token/primitive issues, then Cards, Forms, Menus/Overlays, Feedback and Layout, then Displays and Navigation, before Planning, Socials, Editors/Studio, Chat, Customizers and reusable section families. Check applicable Calendar/Trello/Assistant owners, exports and real consumers. Use approved design evidence and preserve existing React defaults, saved values, public APIs and data/privacy behavior. Use stories or fixtures for real variants and responsive/theme/locale coverage. Check editor phone behavior and public Visitor Chat where affected. Treat unsupported layouts, full template pages and missing app capabilities as named handoffs when they exceed reusable component scope.
- [ ] **P2.4** **Author and review mappings.** Use verified canonical node IDs/keys, the actual React component and valid public import. Map supported variant values, meaningful text/boolean and nested swaps/slots while preserving default and fallback behavior. Require one reviewed record per canonical node and React label unless an intentional non-conflicting variant split is justified and verified. Keep separate shadcn and custom contracts. Inspect the aggregate config target keys for duplicates, missing refs, altered source paths and regressions before review.
- [ ] **P2.5** **Validate locally and integrate.** Strict-parse both configs as shown below. Check output counts, target identities and label/variant collisions, template source paths, public named imports and actual selected snippets across meaningful variants. Use an applicable typecheck and real JSX fixtures, focused tests and Storybook build/browser interaction for changed families. Run applicable repo checks and regenerate/check catalogs for changed exports or registries. Verify relevant app builds/consumer regressions when shared changes affect them. Report every actual command and separate unsupported, skipped or blocked checks.
- [ ] **P2.6** **Gate publication and read back.** After clean local validation, run authenticated `publish --dry-run` on the intended configs/batch with authorized credentials, exact target library, current eligibility/seat/permissions and reviewed source revision. Current Figma documentation includes Professional with one active library and framework, plus Organization and Enterprise, with a Dev or Full seat. Verify the actual workspace entitlement and limits. Verify the masters are publishable and accessible. Keep secrets out of output and logs. Require explicit successful validation in the dry-run log. A dry-run remains separate from an upload. Require explicit permission before Figma library publishing, Code Connect publishing or unpublishing, and separate authorization for any required source push. Once authorized, publish the reviewed pilot first from a source revision accessible to Dev Mode. Read back the exact node, React label, import/source, snippet and representative property/variant behavior in Dev Mode before expanding. Record reviewed revision, target IDs and verified published count. On a mismatch, stop expansion and document the smallest authorized correction. [Figma Code Connect documentation](https://developers.figma.com/docs/code-connect/)

### Generalized Component Mapping

- [ ] Verify finalized React component names and exports.
- [ ] Map approved generic Figma masters to their React implementations.
- [ ] Update obsolete mappings and import paths.
- [ ] Validate component properties and variants.
- [ ] Prevent duplicate mappings for homepage wrappers.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
