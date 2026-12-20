# Shared configuration and defaults

Start in `packages/config/src`. Follow the declared public export for configured URLs in `urls`, settings in `variables`, companion copy in `copy` or portfolio templates in `portfolio`. Check each changed default against its consumers.

Import `portfolioTemplates` and `applyPortfolioTemplate` from `@internal/config/portfolios`. Test a switch with custom sections. Preserve their order, user content, visibility, selection and PDF settings. Example data must stay out of the profile.

| Related change | Actual owner |
| --- | --- |
| New profile field or stored setting | [Compatibility checklist](../references/persisted-fields.md) and `@internal/types` |
| Browser storage key or preference cache | [Runtime](runtime.md) |
| Platform or Studio label | [i18n](i18n.md) |
| Generic URL joining or normalization | [Utils](utils.md) |
| Theme model or CSS | `@mydevstudio/ui/theme/appearance`, `@internal/types/portfolio/themes` and shared UI tokens |
| PageForge blocks, registry or renderer | [Sections](../../repo-sections/SKILL.md) |

Keep site language, theme and visibility independent of CV choices. Keep credentials, authorization and database access outside configuration. Typecheck the affected owners. Test template defaults, legacy documents and affected consumers where relevant.
