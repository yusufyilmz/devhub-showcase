---
"@mystudio/ui": major
---

Every page now has one frame. `PageProviders` and `PageLayout` from `@mystudio/ui/page-shell` replace `PlatformLayout` and `StudioLayout`, and the `@mystudio/ui/platform-layout` and `@mystudio/ui/studio-layout` entries are removed. Pass the header and footer to `PageLayout` as `header` and `footer`, built with `PageHeader` and `PageFooter`.

`PageLayout` owns the page's one `main`. `PageMain`, `StudioPage`, the portfolio layouts, `CompositionFrame`, the editor workspace and the sign-in screens now render no `main`, so an app that used them without `PageLayout` must add one. A published page's own header and footer sit inside that `main`.
