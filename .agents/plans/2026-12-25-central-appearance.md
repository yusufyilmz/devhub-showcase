# Central appearance plan

**Goal:** A page or component changes any appearance setting through one hook (`useAppearance`), every writer of the `data-*` attributes follows the same rule, and `theme/` is laid out so a reader can tell values, writers, state and UI apart.

**Status:** Implemented on 2026-12-25, including the `theme/` restructure (Step 6). Staged, not committed. All tasks done; repository checks do not pass yet because of work outside this plan (see Still open).

**Scope:** `@mystudio/ui` theme code, the Storybook theme decorator and, from Step 6, the portfolio editor controls that moved to PageForge and the callers that validate saved values. Left out: merging the providers into one (rejected), `AppearanceConfigProvider` (words and hidden settings only), the apps' own selectors (`data-accent`, `data-platform`), local selectors on components (`Card`, `RevealCard`, `StatusIndicator`, portfolio demos), and the devstudio/devportfolio switch to `PageLayout`.

**Starting point:** `main` at `f5f8dd380`. The tree has uncommitted work from the `PageLayout` task and from another session (background effects, page headings). Never revert it. Owner: `public-packages/ui`.

## Codebase findings

Paths are under `public-packages/ui/src` unless they start with `apps/`. These are the paths after Step 6; Steps 1 to 5 name the earlier ones.

| File | What it does and what matters here | Used by |
| --- | --- | --- |
| `theme/variables/options.ts` | `appearanceOptions` from five groups (color, font, size, surface, motion) plus effects; types `AppearanceValues`, `AppearanceValue<K>`, `AppearanceMode`, `SavedAppearance` | all theme code |
| `theme/variables/effects.ts` | `effectOptions`, `effectGroups`, `effectStyleKeys`, type `EffectVariable` | writers, `EffectOverrides` |
| `theme/variables/preferences.ts` | `cleanThemePreferences` maps retired names (`themePreferenceAliases`) and drops invalid values. No `"use client"` | provider, document, account saves |
| `theme/variables/attributes.ts` | `appearanceAttributes(values)`: the one rule for `data-*` and style variables | `apply/scope`, Storybook decorator |
| `theme/variables/update.ts` | `updateAppearance`, `changeAppearance` | provider, `useAppearance`, picker |
| `theme/variables/portfolio-themes.ts` | Generated from `packages/types/src/portfolio/themes.ts` with `devtools figma sync-ui-models`; `repo-cli.json` names it | provider, `ThemePicker` |
| `theme/variables/labels.ts`, `sections.ts` | `appearanceLabel`, `appearanceSections` | `theme/appearance` |
| `theme/variables/index.ts` | Public as `@mystudio/ui/theme/appearance` | apps and packages |
| `theme/apply/page/apply-theme.ts`, `bootstrap-script.ts` | Write the document at runtime and before paint. The script cannot import; values are inlined with `JSON.stringify` | `ThemeProvider`, devstudio `PageLayout` |
| `theme/apply/scope/` | `ThemeScopeProvider` and `themeScopeAttributes`: theme one part of a page | previews, `PageLayout` |
| `theme/provider/` | `ThemeProvider`, store, `useAppearance`; `labels/AppearanceConfigProvider` holds words and hidden settings | apps |
| `theme/appearance/` | Pickers and editors; `pickers/` holds color, palette and portfolio theme pickers | apps, PageForge |
| `theme/demo/` | `PreviewTheme`, `ThemeChoices`: shipped preview and chooser cards | marketing and review pages |
| `theme/__mocks__/AppearanceDemos.tsx` | Story-only helpers; excluded from the published build | `AppearanceOptions.stories.tsx` |
| `navigation/theme-toggle/theme-context.ts` | The `ThemePreferences` context carries an optional `updateValues`; `useThemeControls()` falls back to local state | provider, hosts |
| `layout/page-shell/PageLayout.tsx` | Writes `data-brand` on `html`, which the writers now keep | apps (later) |
| `apps/storybook-app/.storybook/decorators/theme-preview.tsx` | Uses `appearanceAttributes` | every story |

### Contracts and excerpts

- CSS reads `data-effect-*` only inside `@supports (... attr(data-effect-glow-opacity type(<percentage>)))` (`styles/tokens/motion.css:39`, `styles/tokens/effects/intensity.css:260`). Elsewhere only the `--effect-*` variable works.
- `variables/attributes.ts` skips `effect-allow-*` and `*-multiplier` from style variables: CSS media queries must keep control of motion.
- `apply-theme.ts`: `restore` maps an appearance name to the page's original value; `restoreValue` puts it back when the choice is gone.

### Patterns to follow

- Document tests: `theme/apply/page/apply-theme.test.ts` (jsdom, `applyDocumentTheme(root(), {preferences}, restore)`, remove all root attributes after each).
- Script tests: `theme/apply/page/bootstrap-script.test.ts` (`run(options)` evaluates the string; `save(key, version, preferences)`).
- Provider tests: `theme/provider/ThemeProvider.test.tsx` (`mount(options)` with `createThemeStore`, stubbed `matchMedia`).

### Callers and side effects

- `applyDocumentTheme`: only `ThemeProvider`. `themeBootstrapScript`: `apps/devstudio/src/components/page-shell/PageLayout.tsx:80`.
- Other `ThemeContext` hosts: `apps/storybook-app/.storybook/providers.tsx` (no `preferences`) and `apps/devportfolio/src/features/home/components/ExampleAppearance.tsx` (`setValues` only). Both must keep type checking, so the new context member is optional.
- `ThemeProvider` users: UI `PageProviders`, `apps/devstudio/src/components/page-shell/PageProviders.tsx`, `apps/devportfolio/src/providers/PageProviders.tsx`. None needs a change.
- No source file sets `--effect-*` by hand (searched `setProperty("--effect-` and quoted `"--effect-*":` keys, tests and stories excluded).
- No existing `useAppearance` (searched whole word).

### Rules that apply

- `packages` and `public-packages` never import apps or `@internal/*`. Modules that server components call have no `"use client"`.
- Hook-only files are camelCase with `use` (`useAppearance.ts`). Cross-folder imports prefer the folder's public entry.
- A published change needs a changeset. A new or changed feature updates `docs/testing/manual-testing.md`.
- Invoke `component-docs` and `write-stories` before editing stories.

### Commands already run

| Command | Observed result |
| --- | --- |
| `pnpm test public-packages/ui/src/theme public-packages/ui/src/layout/page-shell` | 17 files, 110 tests passed |

### Ruled out and unknown

- One `AppearanceProvider` replacing `ThemeProvider`, `ThemeScopeProvider` and `AppearanceConfigProvider`: rewrites saving, account sync and the pre-paint script, and changes both apps.
- Widening `setValues` to accept a function: breaks hosts that pass a plain `(values) => void`.
- **Unknown:** the effect gap is read from code, not seen in Firefox or Safari. P2 tests the missing variables; a browser check is in Verification.
- Removing only duplicated code, without moving folders: tried first, the user rejected it as no restructure.
- Removing `ThemeScopeProvider` (a second context): kept, scoped previews and `PageLayout` need it. It sits in `apply/scope`.

### Checksums

`git hash-object`, taken after Step 6.

```text
ee835a597b3e364d2e2394fe4c1bf48375a99be9  public-packages/ui/src/theme/apply/page/apply-theme.ts
9a15e311b501cc5e0ecdff4108a466e396be8408  public-packages/ui/src/theme/apply/page/bootstrap-script.ts
c022ed517caa81ab3297a8d9b7a36422c0643420  public-packages/ui/src/theme/apply/scope/attributes.ts
1d37db4046872746f771e94e2c40412c35b56be1  public-packages/ui/src/theme/variables/attributes.ts
df9c8bd2dd311ce4337636aeb40d865bdb32d4d1  public-packages/ui/src/theme/variables/update.ts
0a711f3d1cd98d0686899eda37ce36f66ec3a36a  public-packages/ui/src/theme/variables/options.ts
5812d6538e4db77586c1d73b4a0448b1c8c9c120  public-packages/ui/src/theme/variables/preferences.ts
390af43ed3d6464319edd160d346bbc4d5c04989  public-packages/ui/src/theme/variables/index.ts
25b0007e0b69a2b58b439fa77f0b25490173c4ab  public-packages/ui/src/theme/providers/ThemeProvider.tsx
d0d0f2ab680b1fd120167832d79fbf29fdf7b368  public-packages/ui/src/theme/providers/useAppearance.ts
c71b996d0bae10ab7c68a23d43c92fe694b3c5cb  public-packages/ui/src/theme/providers/index.ts
fc98341a9b7bc758de1f8dd9a5d25003073a87f4  public-packages/ui/src/theme/appearance/AppearanceOptions.tsx
3c59501412096c0e7973fd4844f15d1ff157d906  public-packages/ui/src/theme/appearance/ControlledAppearanceOptions.tsx
3a5aca62bafd77777687c68c4fc4179b89a44b7b  public-packages/ui/src/navigation/theme-toggle/theme-context.ts
413b2afb0299914aae63ad1f6291808c419e1b07  public-packages/ui/src/layout/page-shell/PageLayout.tsx
033bdaba228d299c04de5ee03b90b021c26c0977  apps/storybook-app/.storybook/decorators/theme-preview.tsx
0c73a06c0d1959d8722f0c255f3b18eb21139523  public-packages/ui/exports.config.json
```

## Design

```text
useAppearance() → ThemeContext → ThemeProvider → store → applyDocumentTheme ─┐
themeBootstrapScript (before paint) ────────────────────────────────────────┼─ one rule in theme/variables
ThemeScopeProvider / PageLayout → themeScopeAttributes ─────────────────────────────┘
```

`theme/variables` (named `theme/model` in Steps 1 to 5) owns the rule: which keys become attributes and which also need a style variable. Writers keep their own handling of mode, theme and brand, which differ on purpose (restore, `brandReplacesTheme`). Saving and account sync do not change. `setAppearanceVariables` merges; `reset` clears.

## Steps

### Step 1: One rule for attributes and styles

**Paths:** add `theme/model/document-attributes.ts` and `.test.ts`; change `theme/theme-scope/attributes.ts`, `theme/model/index.ts`.

**Uses and provides:**

```ts
export const effectStyleKeys: readonly EffectVariable[]; // no effect-allow-*, no *-multiplier
export function appearanceAttributes(values: AppearanceValues): {
  attributes: Record<`data-${string}`, string>;
  style: Record<`--${string}`, string>;
};
```

It skips `mode`, `theme` and `brand`, names `container` as `data-container-size`, and produces `--effect-*`, `--companion-accent` (`white` → `var(--clr-white)`, else `var(--clr-<name>-600)`) and `--scale-factor` (`scale/100` when numeric).

**Work:**

1. Test `maps settings to selectors and style variables`: `{container:"large", "effect-glow-blur":"20px", "effect-allow-motion":"0", companion:"orange", scale:"110", theme:"ink"}` gives `data-container-size`, both `data-effect-*`, `data-companion`, `data-scale`, no `data-theme`; style is exactly `--effect-glow-blur: 20px`, `--companion-accent: var(--clr-orange-600)`, `--scale-factor: 1.1`.
2. Run `pnpm test public-packages/ui/src/theme/model`. Expected: import fails.
3. Move `preferenceStyles` and the loop from `theme-scope/attributes.ts` into the new file; `themeScopeAttributes` adds only mode, theme and brand. Export both names from `theme/model/index.ts`.
4. Run `pnpm test public-packages/ui/src/theme public-packages/ui/src/layout/page-shell`. Expected: all pass.

**Accept when:** the new test and the existing `ThemeScopeProvider` and `PageLayout` tests pass.

### Step 2: The document gets the effect variables

**Paths:** `theme/document/apply-theme.ts`, `bootstrap-script.ts` and their tests.

**Uses and provides:** `effectStyleKeys` from step 1.

**Work:**

1. Add to `apply-theme.test.ts` `writes a chosen effect as a style variable and removes it with the choice`: apply `{"effect-glow-blur":"20px"}`, expect `--effect-glow-blur` `20px`; apply `{}` with the same `restore`, expect empty.
2. Add to `bootstrap-script.test.ts` `writes saved effects as style variables before paint`, and assert `effect-allow-motion` sets no variable.
3. Run `pnpm test public-packages/ui/src/theme/document`. Expected: both fail on an empty property.
4. In `apply-theme.ts` add `syncEffectStyles(root)`, called last in `applyPreferences`: for each key in `effectStyleKeys`, set `--<key>` from the root's final `data-<key>` attribute, else remove it. In the script, inline `effectStyleKeys` and set the property next to `setAttribute`.
5. Rerun. Expected: all pass.

**Accept when:** both tests pass.

### Step 3: A page's brand survives the provider

**Paths:** `theme/document/apply-theme.ts`, `bootstrap-script.ts` and their tests.

**Work:**

1. Add `keeps the page's brand until the viewer chooses one`: set `root().dataset.brand = "cyan"`; apply `{}` → `cyan`; apply `{brand:"copper"}` with `theme:"platform"` → `copper`; apply `{}` → `cyan`.
2. Add `records the page's brand before replacing it` to the script test: `data-appearance-defaults` contains the original `brand`.
3. Run `pnpm test public-packages/ui/src/theme/document`. Expected: both fail.
4. In `applyDocumentTheme`, before `delete root.dataset.brand`: `if (!("brand" in restore)) restore.brand = root.getAttribute("data-brand");`. In the script's `brand` branch, first `defaults.brand = root.getAttribute("data-brand");`.
5. Rerun. Expected: all pass, including the `brandReplacesTheme` cases.

**Accept when:** both tests pass.

### Step 4: `useAppearance`

**Paths:** add `theme/model/update.ts`, `theme/provider/useAppearance.ts` and `.test.tsx`; change `theme/appearance/options.ts` (re-export `updateAppearance`, `AppearancePreference`), `AppearanceOptions.tsx`, `navigation/theme-toggle/theme-context.ts`, `theme/provider/ThemeProvider.tsx`, `theme/provider/index.ts`, `theme/provider/ThemeProvider.stories.tsx`.

**Uses and provides:**

```ts
export type AppearancePatch = { [K in AppearancePreference]?: AppearanceValue<K> | undefined } & {
  mode?: AppearanceMode;
};
export function changeAppearance(current: AppearanceValues, patch: AppearancePatch): AppearanceValues;
// ThemePreferences gains:
updateValues?: (change: (current: AppearanceValues) => AppearanceValues) => void;

export function useAppearance(): {
  values: AppearanceValues;
  mode: "light" | "dark";
  setMode(mode: AppearanceMode): void;
  setAppearanceVariables(patch: AppearancePatch): void;
  setTheme(value?), setBrand(value?), setFont(value?), setFontSize(value?),
  setRadius(value?), setSpacing(value?), setPortfolioTheme(value?): void;
  reset(): void;
};
```

`changeAppearance` applies `theme`, then `portfolio-theme` (with `getPortfolioThemeAppearance`), then the rest, each through `updateAppearance`. So an explicit `font` wins over a preset. A named setter calls `setAppearanceVariables`; `undefined` clears that key. `mode` goes to `setMode`. The hook uses `updateValues`, or `setValues(changeAppearance(values, patch))` for a host without it.

**Work:**

1. Tests in `useAppearance.test.tsx`, under `ThemeProvider`: `keeps both changes made in one click` (`setFont("serif"); setRadius("pill")` → both saved and on the root); `merges, and clears a key given undefined`; `starts fresh when the theme changes`; `lets an explicit font win over a portfolio theme`; `sends mode to the mode choice`; `works with a host that only has setValues`.
2. Run `pnpm test public-packages/ui/src/theme/provider`. Expected: import fails.
3. Implement. `ThemeProvider.updateValues` reads `store.getState().themePreferences` (cleaned), not the rendered values. `useThemeControls` passes its state setter as `updateValues`. `useAppearanceSettings` uses `changeAppearance`.
4. Rerun `pnpm test public-packages/ui/src/theme`. Expected: all pass.
5. Add a `Setters` story with buttons for theme, font, radius and reset, and a `play` asserting `data-font` on the root. Run `pnpm test:storybook theme/provider`.

**Accept when:** the six tests and the story pass.

### Step 5: Storybook, docs and release note

**Paths:** `apps/storybook-app/.storybook/decorators/theme-preview.tsx`, `docs/testing/manual-testing.md` (section `appearance`), add `.changeset/central-appearance.md` (`"@mystudio/ui": minor`).

**Work:**

1. Replace the decorator's hand-made preset mapping with `appearanceAttributes(preset).attributes`, keeping its toolbar overrides.
2. Add manual steps for `useAppearance` (Setters story, saved after reload) marked **Not run**.
3. Run `pnpm generate:catalogs`; keep only lines this change causes.
4. Run `pnpm check:exports`, `pnpm check:docs`, `pnpm check:links`.

**Accept when:** the toolbar still themes stories and the checks pass.

### Step 6: Restructure `theme/`

Added on 2026-12-25 from the user's annotated tree. It runs after Steps 1 to 5.

```text
theme/
  variables/        values, types, rules (was model/)
  apply/page/       writes <html> (was document/)
  apply/scope/      writes one subtree (was theme-scope/)
  provider/         state and hooks; labels/ for words and hidden settings
  appearance/       editors and dialog; pickers/ for color, palette, portfolio theme
  demo/             shipped preview and chooser cards
  __mocks__/        story helpers, never published
```

**Work done:**

1. Moved the folders above. Public subpaths that stay keep their names; `exports.config.json` lists them by hand and `pnpm generate:exports` fills `package.json`.
2. Renamed `ThemeCustomizer` to `AppearanceCustomizer` and `ThemePicker` to `ThemePicker`. Import paths and story ids stay.
3. Removed `./appearance-dialog` and `./appearance-options` (import from `./appearance`) and `./portfolio-appearance`.
4. Moved the portfolio editor controls to `packages/pageforge/src/editor/portfolio/appearance/` (`AppearanceControls`, `HeroControls`, `ThemePreview`) with a new `ThemePreview.stories.tsx`.
5. Split `ControlledAppearanceOptions` into `PreferenceField`, `ModeField`, `AppearanceToolbar`, `AppearanceSteps`, `categories.ts`, `search.ts`; merged small type and index files into their owners.
6. Removed retired values from `appearanceOptions` (radius, border, animation, transition). Saved data keeps working: `themePreferenceAliases` maps them, the page section schema (`packages/types/src/page/pageforge/section-presentation.ts`) and account saves accept them.
7. Updated the changeset `plain-cats-settle.md`, `DESIGN.md`, design docs, figma files and skills that named old paths.

**Accept when:** theme markup is unchanged by the file split, saved documents with retired values still parse, and no file or doc points at an old theme path.

**Behavior change:** a saved value missing from the lists, such as a removed portfolio theme, is ignored instead of written to the page.

## Verification

Run on 2026-12-25 after Step 6, with the unfinished `providers` move in the tree.

| Check | Command or procedure | Result |
| --- | --- | --- |
| Targeted tests | `pnpm test` on UI `theme`, `layout`, `navigation`, the Storybook setup, PageForge portfolio editor, `types`, devstudio `account` and `tests` | 509 passed, 12 failed: 11 `PageLayout` (no `ToastProvider`), 1 `ui-component-styles` (`providers/LocaleProviders.tsx` imports a missing `./locales`). 4 more files do not import: `@internal/config/i18n/react` is gone |
| Stories | `pnpm test:storybook theme layout/page-shell portfolio/appearance` | 86 passed, 11 failed: all `PageLayout`, same `ToastProvider` cause. `SiteThemeComparison` does not import |
| Repository checks | `pnpm check:imports`, `design`, `docs`, `agents` | Passed |
| Repository checks | `pnpm check:links`, `skills` | Failed: `packages/config/README.md:13` links to the moved `src/i18n/React.tsx` |
| Repository checks | `pnpm check:exports` | Failed: `package.json` lacks `./providers` for the new untracked `providers/index.ts` |
| Types | `tsc --noEmit` per package, last run during Step 6 | Errors only from the toast props, `SurfaceFields.test.ts`, `RowDesign.tsx` and the missing i18n import. Not rerun since |
| Full gate | `pnpm verify` | Not rerun after Step 6; it failed before it |
| Browser flow | Setters story: an effect override changes the computed `--effect-*` | Chromium passed on the `PageProviders` story: 45px became 60px. Firefox and WebKit not run |
| Manual check | `docs/testing/manual-testing.md`, appearance section | Not run |

## Still open

None of these belong to this plan; they keep the checks red.

- Move of the i18n providers to `public-packages/ui/src/providers/`: `./locales` is missing, `./providers` is not exported yet, and PageForge, devstudio and `packages/config/README.md` still use the old path.
- `ToastViewport` changed its props and needs a `ToastProvider`; `PageLayout` tests and stories, devstudio `PageProviders.tsx` and the toast stories are not updated.
- `theme/project-tree.txt` is an empty file of unknown purpose.
- The app switch to `PageLayout`: [page-layout plan](2026-12-24-page-layout.md).

## Risk and rollback

- Saved choices keep the same storage format, so no migration. Retired names are mapped on read.
- Apps outside this repository that import a removed or renamed export break; the major changeset lists them.
- Effect choices that did nothing in Firefox or Safari start to apply. That is the intended fix, and visible.
- Rollback is a revert of the listed files; Step 6 reverts as one set of moves. No step needs a database, deploy or publish approval.

## Execution checklist

- [x] **P1.1** Add the shared attribute rule and use it in `themeScopeAttributes`.
- [x] **P2.1** Write effect variables on the document, at runtime and before paint.
- [x] **P3.1** Keep the page's own brand under `ThemeProvider`.
- [x] **P4.1** Add `changeAppearance` and `useAppearance` with tests.
- [x] **P4.2** Add the `Setters` story.
- [x] **P5.1** Update the Storybook decorator, manual guide, changeset and catalog, then run the verification table.
- [x] **P6.1** Restructure `theme/`, split the large picker file and rename the two pickers.
- [x] **P6.2** Move the portfolio editor controls to PageForge.
- [x] **P6.3** Remove retired and duplicated values; saved documents still work.
- [x] **P6.4** Update the changeset, docs, figma files and skills for the new paths.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | New test failed on the missing import, then 18 files 111 tests passed; UI tsc exit 0 |
| P2.1 | Both new effect tests failed on an empty variable, then document tests 24 passed |
| P3.1 | Three new brand tests failed first, then theme and page-shell 18 files 116 tests passed |
| P4.1 | Hook test failed on the missing import; theme, layout and navigation 65 files 320 tests passed; UI tsc exit 0 |
| P4.2 | Setters story passed in the theme story run; only SiteThemeComparison failed there |
| P5.1 | Decorator tests 15 passed; check:exports, check:docs, check:links passed; verification table filled, pnpm verify failed (see table) |
| P6.1 | Picker markup identical in 14 cases before and after the split; theme tests passed; check:imports exit 0 |
| P6.2 | Theme and portfolio appearance stories run: 71 passed; its one failed file was SiteThemeComparison (i18n import) |
| P6.3 | builder.test and account-preferences tests with retired names passed in the 509-test run |
| P6.4 | check:design, check:docs and check:agents exit 0; check:links and check:skills fail only on the i18n README link |
