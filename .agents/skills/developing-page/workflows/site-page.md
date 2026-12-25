# Site page

For portfolios and sites that customers create. Their pages come from saved documents, so you normally change a section, layout or renderer, not a page file.

1. Read the [business rules](../../repo-business/SKILL.md). Visitors see only published content, and a private or missing site never falls back to another owner.
2. Find the owner:

   | Change | Owner |
   | --- | --- |
   | A section or block | [repo-sections](../../repo-sections/SKILL.md) |
   | Portfolio page frame | [UI portfolio layouts](../../../../public-packages/ui/src/layout/portfolio/pages) |
   | PageForge page frame | [PageForge renderer](../../../../packages/pageforge/src/renderer) |
   | Loading, access and metadata | [Public site](../../../../apps/devstudio/src/features/pageforge/public-site) and [public portfolio](../../../../apps/devstudio/src/features/pageforge/portfolios/public) |
   | A fixed route under `/[username]`, such as a visitor app page | `apps/devstudio/src/app/[username]/<path>`, with `PageMain` and `PageHeading` |

3. Layouts, renderers and sections render no `main`; the root layout has it.

- The site owner's saved theme and background win. Do not add a page background or MyStudio's header here.
- Use theme tokens, never MyStudio brand colors.
- Preview and published pages must use the same renderer.
- Older saved documents must still open. Follow the [persistence rules](../../../../docs/conventions.md#domain-changes-and-persistence).
- Check a published page, a private page and a missing page.
