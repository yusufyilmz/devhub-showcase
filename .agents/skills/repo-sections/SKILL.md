---
name: repo-sections
description: "Use when adding or changing portfolio sections, PageForge site
  page blocks, renderer variants, section ordering, editor previews or saved
  document compatibility."
---

# MyDevStudio sections

Start with [shared section primitives](../../../public-packages/ui/src/sections), [saved section settings](../../../docs/dev-studio/section-system.md#saved-section-settings) and the [PageForge builder reference](../../../packages/pageforge/README.md#section-builder-reference). For design work, check the [Sections plan](../../plans/2026-12-12-ui-sections.md) and [verify one representative section](../design-director/references/design-direction.md#verify-a-section-pilot). Check [public exports](../../../public-packages/ui/package.json) before adding a component. Use `Section` for the frame, `SectionBackground` for decoration and the existing header, content, group and footer slots. Keep authored content and identifiers independent of layout.

Trace the document the editor saves before changing a renderer.

- **Portfolio profiles** use the [section registry and schemas](../../../packages/types/src/section). Follow the [profile workflow](references/workflow.md) for order, visibility, media and older profiles.
- **PageForge sites** use the [page contracts](../../../packages/types/src/page/pageforge). Trace the editor, draft save service and published composition. Check SQL validation, `save_site_page` and `private.pageforge_section_asset_ids` for new stored kinds, variants or assets.

Use the [portfolio renderers](../../../packages/pageforge/src/editor/portfolio/sections), [section editors](../../../packages/pageforge/src/editor/portfolio/section-editors) and [PageForge composition](../../../packages/pageforge/src/editor/original). Keep PageForge controls with its editor and use generic components from `@mydevstudio/ui`. Avoid parallel registries, editors and schemas.

Run `pnpm storybook` and review the changed section and the [Services composition](../../../apps/storybook-app/src/stories/pageforge-mockups/services-composition.stories.tsx) at desktop and phone widths. Verify editing, serialization, rejected inputs, old documents and published output separately.
