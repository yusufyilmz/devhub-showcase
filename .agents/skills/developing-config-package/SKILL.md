---
name: developing-config-package
description: "Change shared configuration, portfolio templates, branding or
  persisted profile settings."
---

# Configuration and profile settings

`@shared/config` owns URLs, storage settings, companion copy, templates and branding. `@shared/types` owns profile contracts and section metadata independently of config. Platform interface copy follows the [i18n skill](../developing-i18n-package/SKILL.md).

- For a persisted field, use its `PortfolioProfile` name throughout. Update its default, schema, affected save/import paths, editor, renderer and PDF projection where applicable. Test accepted and rejected values plus a legacy document omitting the field. The [file map](references/map.md) locates contracts, exports and the fictional profile fixture.
- For sections, follow the [section workflow](../mydevstudio-sections/references/workflow.md) for registry entries, sequence fallback, template storage and renderer selection.
- For themes, align `@shared/types/portfolio/themes`, `@shared/config/theme` and UI CSS variables. Keep portfolio language and theme independent of CV language, layout and visibility. Follow the [business rules](../mydevstudio-business/SKILL.md) for privacy or publication.

Typecheck the affected config and types packages. Run profile contract tests under `packages/types/src/profile`, checks for affected renderers and `pnpm check:exports` for public imports.
