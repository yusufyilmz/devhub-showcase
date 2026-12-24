# Change a theme preference

Use this for a saved theme, brand, mode or density on the whole page. For one region use [Scope a preview](scope-preview.md).

1. Check `appearanceOptions`, `AppearanceValue<typeof key>` and `cleanThemePreferences` from `@mystudio/ui/theme/appearance`, and the picker. Preserve legacy aliases. A new choice needs its label, CSS and validation together, so it belongs with the library owner.
2. Trace the app's theme store into its provider. Match the boot key and version to the store. A version mismatch ignores the saved record. Keep any escaping around the inline script intact.
3. Compare the server attributes, first paint and hydrated root, then switch routes and reset. In `applyDocumentTheme` from `@mystudio/ui/theme/document`, an omitted host theme keeps the current one and `null` clears it. Preserve newer route defaults on reset.

## Brand and preset

Brand replacement is opt-in and missing from older releases. Check that the installed types include `brandReplacesTheme`. If the host requests it, pass `brandReplacesTheme` consistently to bootstrap and provider. A valid brand alone then removes the page preset. An explicit valid theme survives. Check the host forwards the option before relying on it.

Then run [the checks](../SKILL.md#verify).
