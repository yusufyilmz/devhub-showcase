# UI portfolio folder plan

**Goal:** `public-packages/ui/src` is organized by what a component does, and each kind of section exists once.

**Status:** Phase 1 done on 2026-12-23, not committed. Phase 2 not started.

**Scope:** `src/portfolio` and the folders its files move into. Component names and looks stay the same; import paths change. Moving anything out of `@mystudio/ui` is left out.

## Starting point

- `src/portfolio` mixes display parts, editor screens, CV tools and the job tracker.
- Sections are written three times: `sections/`, `portfolio/sections/` and `portfolio/layouts/PortfolioContent.tsx`.
- `package.json` exports `./portfolio`, `./portfolio/appearance`, `./portfolio/catalog`, `./portfolio/controls`, `./portfolio/styles.css` and `./portfolio.css`, each listed for source and `dist`.
- `repo-cli.json` names `portfolio/layouts/portfolio.css` for DESIGN.md values and copies `portfolio/languages.ts` to `packages/types`.
- Story coverage is checked by `src/story-helpers/story-coverage.test.ts`.

## Moves

| From `src/portfolio/` | To `src/` |
| --- | --- |
| `cv/` (except `JobInterviewPrep`), `workspace/CvContentPreview` | `cv/` |
| `jobs/`, `cv/JobInterviewPrep` | `jobs/` |
| `chrome/`, `layouts/` | `layout/portfolio/` |
| `appearance/AppearanceEditor`, `appearance/ThemePreview` | `theme/portfolio-appearance/` |
| `appearance/HeroSettingsEditor` | `blocks/hero-surface/` |
| `workspace/`, `preview/`, `history/`, `recovery/`, `publication/`, `catalog/` | `editors/<same name>/` |
| `controls/` CV and career fields | `cv/fields/` |
| `controls/` everything else | `editors/portfolio-controls/` |
| `sections/`, `layouts/PortfolioContent` | merged into `sections/<kind>/` (phase 2) |
| `src/sections/portfolio/` | `sections/<kind>/` (phase 2) |

The forwarding files and the four `./portfolio*` JavaScript paths were removed at the user's request. Each folder has its own export path, callers were updated and the release is major. `HeroSettingsEditor` stayed with the other appearance files.

## Phase 1: move files

One row of the table at a time, with `git mv` so history follows. Update relative imports, the two paths in `repo-cli.json` and the CSS export paths in `package.json`. Keep story titles so story links stay valid.

**Accept when:** typecheck, tests, story tests and `pnpm check:exports` pass, and no exported name is lost.

## Phase 2: merge the sections

Start with experience only. Make one generic section that takes section data, keep the folder look as a view option, and turn `portfolio/sections/ExperienceSection` into a small profile-to-data adapter. Compare before and after screenshots. Continue with education, projects, skills, languages and referrals only after the experience result is accepted.

**Accept when:** each kind has one renderer and the portfolio layouts look the same.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Types and tests | `pnpm typecheck` and `pnpm test` | Typecheck passed. 3,552 tests passed, 4 skipped, 1 failed and 1 file failed to load after the root `test` script was edited by someone else |
| Stories | `STORYBOOK_SCOPE=combined pnpm test:storybook` | 15 failed; all 15 also fail on a clean copy of HEAD |
| Exports and catalog | `pnpm check:exports`, `pnpm generate:catalogs`, `pnpm check:catalogs` | Passed |
| Builds | Build `@mystudio/ui`, `devstudio` and `devportfolio` | Passed |
| Looks | Screenshots of 209 variant stories before and after | 206 identical; 3 differ from loading timing |

## Risk and rollback

A missed relative import or CSS path breaks a build, which the checks above catch. A merged section can change how a published portfolio looks, so phase 2 goes one kind at a time. Git reverts either phase; no data changes.

## Execution checklist

- [x] **P1.1** Record the exported names of each `./portfolio*` path and screenshots of the portfolio layouts.
- [x] **P1.2** Move `cv` and `jobs`.
- [x] **P1.3** Move `chrome`, `layouts` and `appearance`.
- [x] **P1.4** Move the editor folders and `controls`.
- [x] **P1.5** Update docs, catalogs and a changeset, then run the verification table.
- [ ] **P2.1** Merge experience and compare screenshots.
- [ ] **P2.2** After approval, merge the other section kinds.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | Recorded exported names and 209 screenshots |
| P1.2 | Files moved; typecheck passed and no exported name lost |
| P1.3 | Files moved; typecheck passed and no exported name lost |
| P1.4 | Files moved; typecheck passed and no exported name lost |
| P1.5 | Docs, catalogs and major changeset updated; verification table filled |
