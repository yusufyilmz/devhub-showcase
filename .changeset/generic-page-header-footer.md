---
"@mystudio/ui": major
---

`PageHeader` and `PageFooter` no longer contain the MyStudio brand or copy, so any app can use them. `PlatformLayout` and `StudioLayout` supply it and keep their props.

- `PageHeader` needs a `brand` in place of `homeHref`. It also takes `menuGroups`, `navigationEnd`, `linkAs`, `closeLabel`, `className`, `barClassName` and a `current` flag on each link. Without links it shows no menu button.
- `PageFooter` needs a `brand` in place of `homeHref`. Use `groups` for `footerGroups`, `action` for `createHref`, and `description`, `navigationLabel` and `credit` or `copyright` for `footerLabels`. It also takes `themeLabels`, `settings`, `className` and `contentClassName`.
- `MobileMenu` takes a `closeLabel`. `PlatformLayout` and `StudioLayout` take `labels.closeMenu`.
