---
"@mystudio/ui": minor
---

Add `@mystudio/ui/theme/provider` (`createThemeStore`, `ThemeProvider`, `useThemeAccount`, `useThemeSync`, `useThemeSettings`) and the saved theme record helpers in `@mystudio/ui/theme/document`. Add `AppearanceConfigProvider` to `@mystudio/ui/appearance` for translated panel, dialog and toggle text and hidden settings, `closeLabel` on `DialogContent` and `clearLabel` on `SearchBar`.

`MouseCircle` now follows the `effect-allow-pointer-effects` setting: it is hidden when pointer effects are off, including through reduced motion or a "none" transition or animation choice.
