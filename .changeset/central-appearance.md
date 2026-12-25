---
"@mystudio/ui": minor
---

Add `useAppearance` to `@mystudio/ui/theme/provider`: `setTheme`, `setFont`, `setFontSize`, `setRadius`, `setSpacing`, `setBrand`, `setPortfolioTheme`, `setMode`, `setAppearanceVariables` and `reset`.

`@mystudio/ui/theme/appearance` now exports `appearanceAttributes`, the one rule that turns settings into `data-*` selectors and style variables. The document, the script that runs before paint and `ThemeScope` share it, so effect colors and strengths now also apply to the whole document.

`ThemeProvider` keeps a page's own `data-brand` until the visitor chooses a brand.
