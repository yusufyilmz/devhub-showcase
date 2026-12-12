---
name: mydevstudio-sections
description: "Use when adding or changing portfolio sections, PageForge site
  page blocks, renderer variants, section ordering, editor previews or saved
  document compatibility."
---

# MyDevStudio sections

Identify which document the editor saves before changing a renderer.

- **Portfolio profile sections** use [the section registry and schemas](../../../packages/types/src/section), the renderer under `packages/ui_old/src/sections/renderers` and the editor dispatcher under `packages/ui/src/editors`. Follow the [portfolio section workflow](references/workflow.md) for stable IDs, ordering, visibility, media and older profiles.
- **PageForge site page blocks** use [PageForge contracts](../../../packages/types/src/page/pageforge) with an editor and published composition in [the PageForge UI](../../../packages/ui_old/src/pageforge). Trace the affected block from the editor through the draft save service to the public renderer. For a new stored kind, variant or asset field, check the SQL document constraint, `save_site_page` validation and `private.pageforge_section_asset_ids` in the migrations. Keep draft-only placeholders out of published output.

Verify the default, existing documents, rejected inputs and the affected preview and published views. Keep the owner's content independent from its layout. Check mobile layout and safe media handling for the changed family.
