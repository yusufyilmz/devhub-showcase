---
"@mystudio/ui": major
---

One place for every theme value and rule.

- `themeOptions` is gone. Use `appearanceOptions` from `@mystudio/ui/theme/appearance`.
- The `ThemePreferences` type is gone. Use `SavedAppearance` for stored choices and `AppearanceValues` for checked ones.
- `useAppearanceSettings` is gone. Use `useAppearance` from `@mystudio/ui/theme/provider`.
- `@mystudio/ui/appearance` exports components and their label types only. Import values, `updateAppearance` and types from `@mystudio/ui/theme/appearance`. The picker helpers `appearanceSections`, `choices`, `matchesSetting`, `matchingEffects` and `themePalette` are no longer public.
- A saved retired value, such as the shadow `deep`, now applies before the first paint.
- `ThemeCustomizer` is now `AppearanceCustomizer`, and `ThemePicker` is now `PortfolioThemePicker`. Their props types follow. The import paths stay.
- `@mystudio/ui/appearance-dialog` and `@mystudio/ui/appearance-options` are gone. Import from `@mystudio/ui/appearance`.
- `@mystudio/ui/portfolio-appearance` is gone. The portfolio editor controls are part of PageForge.
- `appearanceOptions` lists current names only: the radius values `none`, `moderate` and `circle`, the border value `moderate`, the animation values `base` and `elastic`, and the transition value `elastic` are gone. `cleanThemePreferences` still maps saved ones to the current names.
- A saved value that is not in the lists, such as a removed portfolio theme, is now ignored instead of written to the page.
