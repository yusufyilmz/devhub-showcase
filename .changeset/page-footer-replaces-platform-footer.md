---
"@mystudio/ui": major
---

The Platform and Studio layouts now compose the shared `PageHeader`, `PageMain` and `PageFooter`. `PlatformLayout`, `StudioLayout`, `StudioPage` and `StudioPageHeading` keep their import paths and props.

- `PlatformHeader` and `StudioHeader` are removed. Use `PageHeader` from `@mystudio/ui/header`.
- `PlatformFooter` and `StudioFooter` are removed. Use `PageFooter` from `@mystudio/ui/footer` and pass `language` where you passed `footerLanguage`.
- `StudioHeading` is removed. Use `StudioPageHeading`, which takes the same props.
- The matching `Props` types are removed. Use `PageHeaderProps` and `PageFooterProps`.
