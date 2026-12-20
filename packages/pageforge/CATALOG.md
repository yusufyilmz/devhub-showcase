<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# PageForge

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "readPage" --package @internal/pageforge --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

See the [visual guide](README.md) for the page and section hierarchy, preview controls and storage boundaries.

Use `@internal/pageforge/templates` for the shared v1 site and page starters, section presets and template keys. Studio and the preview stories use the same definitions. Use `@internal/pageforge/portfolio` for portfolio data mapping and imports and `@internal/pageforge/portfolio/ui` for profile selection and creation. Import portable layouts from `@mydevstudio/ui/portfolio`, source links from `@mydevstudio/ui/portfolio/controls` and template rendering from `@mydevstudio/ui/sections`. Use `@internal/pageforge/transfer` for site cloning and file transfers. Draft persistence stays in `@internal/lib`.

Use `@internal/pageforge/sections` for the portable section builder, catalog entries and block layout operations. The strict document and block types live in `@internal/types/page`. The private builder service stores v2 drafts separately from v1 saves and releases.

Use `@internal/pageforge/pages` to edit, validate and render draft pages and resolve inherited theme values. `readPage` and `serializePage` support existing pages and v2 groups with ordered slots. `renderPage` delegates v1 pages to their original renderer and resolves each visible v2 placement by ID. The host owns access, asset approval and persistence.

Use `@mydevstudio/ui/portfolio/controls` for text and multiline inputs. Load `@internal/pageforge/portfolio/section-editors` for profile editing and `@internal/pageforge/portfolio/section-catalog` for browsing examples. Published layouts resolve saved portfolio sections through `@internal/pageforge/portfolio/ui`.

## Editor components

| Task | Import | Source |
| --- | --- | --- |
| Render the editor workspace and profile fields | `@mydevstudio/ui/portfolio` | [Workspace](../../public-packages/ui/src/portfolio/workspace/EditorWorkspace.tsx) |
| Calculate profile completion, undo edits and recover drafts | `@internal/pageforge/portfolio/editor` | [Editor operations](src/editor/portfolio/editor.ts) |
| Choose a portfolio theme, accent and hero background | `@internal/pageforge/portfolio/appearance` | [Appearance editor](src/editor/portfolio/appearance/AppearanceEditor.tsx) |
| Apply portfolio presets and palette variables | `@mydevstudio/ui/portfolio/styles.css` | [Portfolio styles](../../public-packages/ui/src/portfolio/layouts/portfolio.css) |
| Preview a private draft at different widths | `@internal/pageforge/portfolio/preview` | [Responsive preview](src/editor/portfolio/preview/ResponsivePortfolioPreview.tsx) |
| Review publication and schedule changes | `@internal/pageforge/portfolio/publication` | [Publication controls](src/editor/portfolio/publication/PublicationControls.tsx) |
| Review and restore earlier drafts | `@internal/pageforge/portfolio/revision-history` | [Revision history](src/editor/portfolio/revision-history/RevisionHistory.tsx) |
| Edit private CV versions | `@internal/pageforge/portfolio/cv-versions` | [CV versions](src/editor/portfolio/cv-versions/CvVersionsEditor.tsx) |
| Manage saved searches and applications | `@internal/pageforge/portfolio/jobs` | [Job Hunter](src/editor/portfolio/jobs/JobsDashboard.tsx) |
| Manage pages, site defaults and settings | `@internal/pageforge/site-builder` | [Site Editor](src/editor/site-builder/SiteEditor.tsx) |
| Edit a page, open the section catalog and resize columns | `@internal/pageforge/page-builder` | [Page Builder](src/editor/page-builder/PageBuilder.tsx) |
| Edit a section or a block | `@internal/pageforge/section-builder` | [Section Builder](src/editor/section-builder/SectionBuilder.tsx) |
| Preview original and grouped documents | `@internal/pageforge/preview` | [Page document](src/editor/preview/PageDocument.tsx) |
| Edit existing original drafts | `@internal/pageforge/page-builder` | [Original editor](src/editor/page-builder/original/OriginalPageBuilder.tsx) |
| Choose and apply a starter | `@internal/pageforge/templates/ui` | [Template gallery](src/editor/templates/StarterGallery.tsx) |

The server uses `@internal/pageforge/pages/edits` for validated edits and `@internal/pageforge/pages/assistant` for proposal schemas. These modules work without React.

## Authoring

- Call `createSection(id)` for a blank draft or `createSectionPreset({ kind: "services" }, allocateId)` for Event options. Use `importServicesComposition` to extend the original Services fixture. Use `readSection` and `serializeSection` for the editor JSON format.
- Apply `applySectionCommands(draft, commands)` to a validated snapshot. Positions are zero-based after removal. A null parent means the root body. Moving preserves IDs. Duplicate commands carry one new ID per entry in `sectionReferences(subtree).id` order. Allocate once before submitting a request. Whole-section copies use `copySection`.
- Use `prepareInsertion` and `confirmInsertion` for a contextual page insertion. Discarding a preview changes nothing. The returned intent belongs to the page transaction. Record one immutable host snapshot per accepted batch with `recordChange`. Keep identity, current revision, retries and editor selection outside undo history.
- Use `createSectionLayout` for weighted page rows. A click selects a slot through `getLayoutCell`. Resolve its placement in the page or use `setLayoutPlacement` after confirming an insertion. Use `addLayoutCell` for a new sibling or `splitLayoutCell` to divide a slot in either direction. `deleteLayoutCell` reports detached placements and leaves section records intact.
- Use `layoutSizes` for cell dimensions relative to a sheet of five row units and 100% width. `sectionMinimumSize` applies the largest minimum on each axis across visible blocks. Override `defaultSectionSizeRules` to tune minimums per block. Check `sectionFits` before inserting or splitting. Pass the placement minimums to `constrainDividerDrag` to keep nested content within bounds. The [playground](http://127.0.0.1:6006/?path=/story/pageforge--playground) uses these defaults.
- Use `moveLayoutPlacement` to move an existing placement or exchange two placements. It preserves section data and returns `null` for an invalid fit in either direction. A drop from the example list instead creates an independent copy. Record one accepted drop as one change.
- Pass the two neighboring IDs and their combined size in client pixels, excluding gutters, to `beginDividerDrag`. Use `previewDividerDrag` from that snapshot on every move. Record one change on release, discard the preview on cancellation and use `resizeDivider` for direct ratio changes. Store only the resulting layout in the page draft.
- Use `sectionCapabilities` and `sectionToolSchema` for discovery. The host supplies verified scope and eligible resources, reviews with `reviewSectionProposal`, then calls `acceptSectionProposal` against the current draft. Recheck authorization and references on the server before persistence. Only expose controls backed by a working renderer.
