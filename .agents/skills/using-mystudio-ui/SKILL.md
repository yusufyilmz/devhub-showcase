---
name: using-mystudio-ui
description: "Use when an app needs an @mystudio/ui import, prop or variant, a control lost its styles, a theme flashes on reload, a brand hides a preset or a preview menu picks up the page colors. For shared component design or visual review use repo-ui. For page structure use developing-page."
---

# Use @mystudio/ui in an app

This file works in any app that installs `@mystudio/ui`. If this skill's folder has `references/host.md`, read it for this repository's own paths, callers and commands.

## Boundary

The library supplies controls and tokens. Hosts own copy, data, actions and visitor preferences. Keep permissions on the server.

For “can we use this?” give the import, relevant props and defaults, a caller and any missing behavior. Stop before editing.

## Read first

- Search the [UI catalog](references/CATALOG.md) for the component, its import and its story. It is large, so search it by name and read only the matching rows. It is generated from the package.
- Read the parts of the [design guide](../../../DESIGN.md) on the property you change, such as spacing, theming or effects. Its values are generated with `pnpm exec devtools generate design`.
- Check the `exports` in the installed `@mystudio/ui/package.json`. The installed release can be older than this skill, so confirm that a name exists before using it.
- Read `docs/styling.md` in the package before changing styles or themes.
- Before a visual edit follow the `repo-ui` and `repo-storybook` skills, if the repository has them.

## Map

| Symptom | Start here | Check |
| --- | --- | --- |
| Missing styles in one app | The app's global stylesheet | `@mystudio/ui/foundation.css` loads once, and `@source` covers every folder with app classes |
| Wrong on first paint | The root layout and `themeBootstrapScript` from `@mystudio/ui/theme/document` | Initial HTML, saved version and account overrides before React mounts |
| Wrong after mount or reset | The app's providers and `ThemeProvider` from `@mystudio/ui/theme/provider` | Route defaults and the app's single visitor store |
| Only a preview or menu is wrong | `ThemeScope` and `useThemeScope` from `@mystudio/ui/theme-scope` | Local attributes and the actual portal surface |

## Choose the right export

These exports look alike. Each path is a subpath of `@mystudio/ui`. For anything not listed, use the [UI catalog](references/CATALOG.md). Confirm props in the types before importing.

| Need | Use | Common wrong choice |
| --- | --- | --- |
| Confirm a delete or other irreversible action | `AlertDialog` from `/alert-dialog` | `Dialog`. The `AlertDialog` backdrop is inert, so an outside click cannot dismiss it. |
| Ask for a decision or a short form in a modal | `Dialog` from `/dialog` | `Popover`, which is for a small panel beside its trigger |
| Edit beside a canvas that stays interactive | `DockedDrawer` from `/drawer` | `Sheet` or `Drawer`. Both keep focus inside and close on an outside click. |
| Open a side panel for a longer task | `Sheet` from `/sheet` | `Drawer`, which is for a short task such as display options on a phone. Set its `direction` on the root. |
| List actions for one item | `DropdownMenu` from `/dropdown-menu` | `Select`, which holds a value |
| Report the outcome of an action | `Toast` from `/toast` | `Alert` from `/alert`, a static inline message |
| Keep a message on a page or section | `Banner` from `/banner` | `Toast` |
| Switch between panels of content | `Tabs` from `/tabs`, or `ContentTabs` from `/content-tabs` for a data array | `SegmentedControl`, which selects a value and renders no panels |
| Pick exactly one filter or view | `SegmentedControl` from `/segmented-control` | A single `ToggleGroup`, which lets people clear the active option |
| Turn one setting on or off at once | `Switch` from `/switch` | `Checkbox`, which accepts or selects an option |
| Submit one choice from a menu with a form | `SelectField` from `/select` | A bare `Select`, which leaves the label and empty choice to the caller |
| Pick one from a few visible options | `RadioGroup` with `RadioButton`, or `OptionSelector` for pills and swatches | `RadioGroupItem` alone, which needs a separate label |
| Label a status or count | `Badge` from `/badge` | `Tag` or `Chip` |
| Label a category that people can click or remove | `Tag` from `/tag` | `Badge`, which is not interactive |
| Hold the place of loading content | `Skeleton` from `/skeleton` with a loading message | `Skeleton` alone. It is hidden from assistive technology. `Spinner` has its own status role. |
| Enter a date | `DatePicker` from `/calendar` | `Calendar`, kept for existing callers |
| Show scheduled events | `EventCalendar` from `/event-calendar` | `Calendar` |
| Hide one optional group | `Collapsible` from `/collapsible` | `Accordion`, which is for several related sections |

## Procedure

### Choose or replace a control

1. Follow the public subpath in the package `exports` to its `.d.ts` file for props, and to the code beside it for defaults. Find current callers by searching the app for the import path.
2. Check the nearest adapter's element, submit behavior, accessible name, pending state, error and retry. Preserve its localized copy and handlers. Reuse an existing wrapper when it already maps these states.
3. Change the caller, its test and story together. If the API falls short, compose supported exports or report the gap. A shared API change belongs with the library owner. Keep private source imports out of callers.

### Diagnose missing styles

1. Compare the same variant in its story and host. If the whole host is unstyled, check the root layout loads its globals and imports `@mystudio/ui/foundation.css` once. The foundation scans UI. Keep portfolio CSS optional.
2. For one missing utility check the host's relative `@source` and spell out complete class names. For a missing component rule check its own CSS import reaches the build. See `docs/styling.md` in the package.
3. Use a variant first, then token utilities and `cn` from `@mystudio/ui/cn`. Pair `bg-card text-card-foreground` or `bg-popover text-popover-foreground`. Keep focus visible. Explain any CSS exception at its owner.

### Change a document preference

1. Check `appearanceOptions`, `AppearanceValue<typeof key>` and `cleanThemePreferences` from `@mystudio/ui/theme/appearance`, and the picker. Preserve legacy aliases. A new choice needs its label, CSS and validation together, so it belongs with the library owner.
2. Trace the app's theme store into its provider. Match the boot key and version to the store. A version mismatch ignores the saved record. Keep any escaping around the inline script intact.
3. Compare the server attributes, first paint and hydrated root, then switch routes and reset. In `applyDocumentTheme` from `@mystudio/ui/theme/document`, an omitted host theme keeps the current one and `null` clears it. Preserve newer route defaults on reset.

### Scope a preview or portal

1. Wrap the smallest region in `ThemeScope` from `@mystudio/ui/theme-scope`. Put `theme`, `brand` and resolved `mode` on the scope. Use `appearance={{ spacing: "compact" }}` for density alone. Resolve System at the root.
2. The package overlays, such as `DropdownMenu`, already forward the scope. In custom portal content call `useThemeScope()` below the provider. Spread the attributes on the detached surface and merge its styles with the returned `style`.
3. Compare computed colors on trigger, open menu, sibling and root. If a change escapes the preview, remove only your override and retest. A dark ancestor can still match a light preview.

## Rules and traps

- A preset supplies defaults. An ordinary nested scope can still inherit a brand. Use `isolated` for an independent preview. Disabled animation and transition still win.
- Brand replacement is opt-in and missing from older releases. Check that the installed types include `brandReplacesTheme`. If the host requests it, pass `brandReplacesTheme` consistently to bootstrap and provider. A valid brand alone then removes the page preset. An explicit valid theme survives. Check the host forwards the option before relying on it.

## Example

The inner region must stay independent of a dark blue parent.

```tsx
import { ThemeScope } from "@mystudio/ui/theme-scope";

export function Preview() {
  return (
    <ThemeScope brand="blue" mode="dark" theme="studio">
      <ThemeScope isolated>Independent preview</ThemeScope>
    </ThemeScope>
  );
}
```

Expect Platform, light mode and no `data-brand` inside. The parent stays dark and blue.

## Verify

Run the caller's test and story, then the app's typecheck. Take the commands from the repository's `AGENTS.md`. Check that the tests you named really ran, then keyboard, long labels, narrow and wide layouts, both modes, a second brand and reduced motion. For a scoped preview also check inheritance, portals and unaffected siblings. Report untested states.

## Related skills

Use these by name if the repository has them: `developing-page` for landmarks, `design-implementation` for Figma and `using-mystudio-services` for storage.
