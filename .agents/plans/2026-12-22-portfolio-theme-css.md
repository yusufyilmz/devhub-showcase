# Portfolio theme CSS plan

**Goal:** Portfolio theme colors, corner size and title font are defined once, in CSS, and selected with `data-portfolio-theme`. Every theme looks as it does today.

**Status:** Implemented and checked locally on 2026-12-22. Not committed.

**Scope:** The eight portfolio themes and sixteen preview accents. Theme IDs, names, saved profiles, the database and the Studio and Platform color themes are left unchanged.

**Starting point:** The values live in `packages/types/src/portfolio/themes.ts`. `devtools sync-ui-models` copies that file to `public-packages/ui/src/theme/model/portfolio-themes.ts`. `ui/scripts/generate-portfolio-tokens.mjs` then writes CSS for the default theme and the accents only. Other themes reach the page as inline variables.

The value helpers were not exported from `@mystudio/ui`. The library gains CSS selectors and an `attributes` option prop, so the release is minor.

## Design

- `color/portfolio.css` becomes hand-written and owns every value, as `[data-portfolio-theme="paper"] { --portfolio-bg-light: …; }`. Accents use `[data-preview-palette="…"]`.
- Callers set the attribute instead of spreading a style object. Nested previews keep working because the variables inherit.
- Swatches that read a color in JavaScript use `var(--portfolio-…)` on an element that carries the attribute.
- TypeScript keeps theme IDs, names, descriptions, swatch mode and the appearance choices (border, font, spacing), which are settings and not CSS values.
- The loading script in `themeStorage.ts` only sets the attribute.

| Caller | Change |
| --- | --- |
| `apps/devstudio` page shell and home previews | Attributes instead of inline variables |
| `apps/devportfolio` `ExampleAppearance` | Same |
| `packages/pageforge` `ResponsivePortfolioPreview` | Same |
| `packages/runtime` `themeStorage` | Drop the embedded value table |
| `ui` `theme-scope`, `ThemePreview`, `LookPicker`, appearance styles | Same |
| Contrast test | Read values from the CSS |

## Steps

### Step 1: Record today's values and move them to CSS

**Paths:** `public-packages/ui/src/styles/tokens/`.

**Work:** A failing test that compares the computed value of every theme, mode and accent with the current TypeScript values. Add the CSS until it passes.

**Accept when:** All values match exactly.

### Step 2: Switch the callers

**Paths:** The callers in the table.

**Work:** One package at a time, with its tests and stories.

**Accept when:** No caller reads a color from TypeScript.

### Step 3: Remove the old copies

**Paths:** Both model files, the token script, `repo-cli.json`, docs and a changeset.

**Work:** Delete the palettes, the shape table and the generator. Decide the release type after checking the public exports.

**Accept when:** Each value exists in one file.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Targeted tests | Vitest for `@mystudio/ui`, `@internal/runtime`, `@internal/pageforge` and both apps | Passed: `pnpm test`, 14 of 14 tasks; `pnpm typecheck` passed |
| Static, security and affected checks | `pnpm verify` | Failed on older lint errors in `packages/trello` and the local `.claude/settings.local.json`. Complexity, exports, imports, secrets, security, docs, links passed |
| Stories | Storybook test run for theme and preview stories | No component test failures; accessibility warnings remain. 29 of 30 screenshots identical; the bare `ResponsivePortfolioPreview` arrange story now uses the default font |
| Browser | Value comparison and Playwright theme, controls, home and Tailwind specs | 152 of 152 values identical. 20 passed, 1 skipped, 3 failed the same way on a clean copy of HEAD. Manual check not run |

## Risk and rollback

A missed caller shows the default colors instead of the chosen theme, and a wrong loading script causes a color flash on first paint. The browser check covers both. Git reverts the change; no data is migrated.

## Execution checklist

- [x] **P1.1** Write the value comparison test and record the failure.
- [x] **P1.2** Add the CSS until every value matches.
- [x] **P2.1** Switch the UI library callers.
- [x] **P2.2** Switch runtime, pageforge and both apps.
- [x] **P3.1** Remove the TypeScript values and generator, update docs, then run the verification table.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | Comparison test failed 24 of 24 before the CSS was added |
| P1.2 | Comparison test passed 24 of 24; 152 computed values identical to the baseline |
| P2.1 | ui tests passed (1139); ThemeChoices and PalettePicker tests failed then passed |
| P2.2 | typecheck passed; runtime, pageforge and both app tests passed |
| P3.1 | Palettes and generator removed; sync-ui-models check up to date; verification table filled |
