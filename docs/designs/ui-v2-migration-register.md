# UI v2 migration register

UIV2-001 · [Ticket](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be) · [Plan](../../.agents/plans/2026-12-10-ui-package-migration.md) · [Foundations register](ui-v2-foundations.md) · [Figma UI directory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041)

Read on December 10, 2026 at commit `67f5c572` (`main`) with uncommitted UI v2 and Storybook work in the checkout. **The dispositions and boundaries below are proposals until approved.**

## Per-export register

[ui-v2-migration-register.csv](ui-v2-migration-register.csv) has one row for each of the 299 public `@shared/ui` paths, with wildcards expanded: source, stories, tests, CSS, Code Connect files and node IDs, shared dependencies, internal importers and every consumer file outside the package.

It tracks families, not each code variant or nested helper. Variant detail is in Figma and the [family ledger](figma-ui-family-ledger.json) (December 7).

| Disposition | Exports | Meaning |
| --- | --- | --- |
| revise | 168 | Rebuild in UI v2 under its category ticket. Typography is done. |
| legacy-only | 102 | Sections, PageForge, portfolio, Studio and provider code stays with its owner and later consumes v2 controls. |
| reuse | 26 | Styles, helpers and the root theme provider stay as they are. |
| blocked | 3 | Editors and customizers come last, after the builder contracts are rechecked. |
| retire | 0 | No export lacks both consumers and a story. Retirement is decided per category. |

| v1 group | Figma category | Exports | With stories | With tests | With Code Connect | Consumers | Disposition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| actions | Actions | 11 | 10 | 4 | 6 | billing, mezatonline, my-dev-studio, storybook-app, trello | revise |
| cards | Cards | 5 | 3 | 2 | 1 | billing, my-dev-studio, storybook-app, trello | reuse, revise |
| chat | Chat | 4 | 1 | 0 | 0 | my-dev-studio | revise |
| core (primitives) | By primitive | 61 | 3 | 5 | 23 | mezatonline, my-dev-studio, trello | revise |
| customizers | Editors & Customizers | 2 | 1 | 1 | 0 | none | blocked |
| display | Displays | 10 | 9 | 1 | 1 | my-dev-studio | revise |
| editors | Editors & Customizers | 1 | 1 | 0 | 0 | none | blocked |
| effects | Layout | 2 | 1 | 0 | 0 | none | revise |
| feedback | Feedback | 9 | 7 | 1 | 0 | my-dev-studio, trello | revise |
| forms | Forms | 35 | 31 | 3 | 30 | mezatonline, my-dev-studio, storybook-app, trello | reuse, revise |
| icons | Icons | 1 | 1 | 0 | 0 | my-dev-studio, trello | revise |
| layout | Layout | 15 | 11 | 3 | 4 | my-dev-studio, trello | revise |
| navigation | Navigation | 12 | 10 | 4 | 11 | my-dev-studio | revise |
| overlays | Overlays | 2 | 2 | 0 | 0 | my-dev-studio, trello | revise |
| planning | Planning | 1 | 1 | 0 | 0 | my-dev-studio | revise |
| socials | Socials | 1 | 1 | 0 | 0 | none | revise |
| typography | Typography | 1 | 1 | 1 | 1 | my-dev-studio, storybook-app, trello | revise (done) |
| sections | Section library | 88 | 66 | 9 | 62 | my-dev-studio | legacy-only |
| portfolio, pageforge, studio, providers | — | 17 | 6 | 9 | 1 | my-dev-studio, storybook-app | legacy-only |
| styles | — | 12 | 0 | 0 | 0 | my-dev-studio, storybook-app | reuse |
| theme | — | 2 | 1 | 0 | 0 | my-dev-studio, storybook-app | reuse |
| lib, utils, seo, radix, storybook, registry, postcss | — | 7 | 0 | 0 | 0 | my-dev-studio | reuse |

## Figma

Live read-only counts for pages 02.02 to 02.18: 269 component sets, 82 standalone components and 1,626 variants, plus 876 icons. The earlier read-back was 323 masters and 1,535 variants.

Counting only public masters named `MyDevStudio / …`, 299 exist and 192 have no UI v1 Code Connect mapping. Review specimens, backups and private parts are excluded.

| Page | Masters | Without v1 mapping |
| --- | --- | --- |
| [Typography](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1042) | 5 | 1: ContentText (mapped in v2) |
| [Actions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20891) | 14 | 8: IconButton, ScrollButton, Toggle, ActionGroup, StudioButton parts, interaction preview |
| [Cards](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20892) | 25 | 18: Card parts, ContentItem, SectionCard, MetricCard, media specimens |
| [Forms](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20893) | 21 | 0 |
| [Overlays](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20894) | 18 | 17: every overlay except one |
| [Feedback](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20895) | 13 | 11: Alert, Banner, Chip, Tag, Toast, Avatar, EmptyState, Progress, Skeleton, others |
| [Layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20896) | 37 | 31: Background layers, section parts, Flex, grids and others |
| [Planning](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20897) | 18 | 4: Trello card and column, training week selector |
| [Socials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20898) | 8 | 0 |
| [Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899) | 39 | 31 |
| [Displays](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20900) | 33 | 29 |
| [Navigation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20901) | 42 | 19: ten are profile menu icons |
| [Chat](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20902) | 22 | 19 |
| [Assets](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1210-1040) | 4 | 4: showcase media |

[Icons](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4-463) are `lucide-react` glyphs and need no per-icon port. `@shared/ui-v2/icons` adds only `GitHubIcon` and `LinkedInIcon`, which lucide lacks. The other v1 filled icons map to lucide names at adoption: ArrowBack to ArrowLeft, ArrowDownward to ArrowDown, ArrowForward to ArrowRight, Chat to MessagesSquare, Close to X, Dashboard to LayoutDashboard, Edit to Pencil, Email to Mail, ExternalLink to ExternalLink, Info to Info, Menu to Menu, Pdf to FileText, Phone to Phone, Referral to BadgeCheck, Send to Send.

## Styles and dependencies

Every stylesheet's owner is listed in the [foundations register](ui-v2-foundations.md#stylesheet-disposition). The [UI catalog](../../packages/ui/CATALOG.md) lists package dependencies. UI v2 takes only theme, config, runtime, types, utils and generic libraries.

## UI v1 to UI v2 map

| UI v1 | UI v2 | Differences |
| --- | --- | --- |
| `Typography` roles from `@shared/ui/typography` | `@shared/ui-v2/typography` | Same names and props. |
| `Eyebrow` | `@shared/ui-v2/eyebrow` | Same props. |
| `PageHeading` | `@shared/ui-v2/page-heading` | Same props. The small top title uses the Eyebrow style. |
| `SectionHeading` | `@shared/ui-v2/section-heading` | Same props. The default top title uses the Eyebrow style. Check layouts before swapping. |
| none | `@shared/ui-v2/content-text` | New. |
| `PreviewThemeFrame` (home preview) | `@shared/ui-v2/theme-scope` | New general scope. The v1 frame stays for portfolio templates. |
| `packages/ui/src/lib/motion.ts` | `@shared/ui-v2/motion`, `motion-presence` | New presets. The marketplace helper stays. |

Import one subpath per component. UI v2 has no group barrel. No adapters are needed because no app consumes UI v2 yet.

## Boundaries, rollback and evidence

- UI v1 receives necessary fixes only. Copy no whole package; move one feature at a time.
- Keep one theme source, one preference store and the existing section schema, registry and builder services.
- UI v2 does not import UI v1, domain packages or apps. [A package test](../../packages/ui-v2/src/boundaries.test.ts) enforces it.
- Roll back by restoring a consumer's v1 import. Shared theme changes need their own revert.
- Each migrated family needs: Figma node IDs, stories, tests, a Code Connect mapping, light and dark and narrow-width checks, and its consumers listed.

## Sequencing and existing work

Foundations (001–007), then Actions, Forms, Overlays, Feedback, Layout, Typography, Cards and Navigation, then a real composed section (024), then Displays, Planning, Socials, Chat, Icons and Assets, with Editors & Customizers last. App adoption (039–040) can start per finished category.

Section Builder and Page Builder tickets keep their feature work. UI v2 supplies controls and layout to them and does not change saved documents.

Merged: [#233](https://github.com/yusufyilmz/devhub-showcase/pull/233) section component refactor, [#234](https://github.com/yusufyilmz/devhub-showcase/pull/234) theme foundations and v2 Typography, [#235](https://github.com/yusufyilmz/devhub-showcase/pull/235) verification. No pull request was open when this was read. Uncommitted work is not counted as done.

## Editors and Customizers

The [UIV2-028 editor pass](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465) reviewed the [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899) and used UI v1 to check existing editor behavior. The [UI v2 Editors catalog](../../packages/ui-v2/UI-CATALOG.md#editors) links the shared components to their Figma masters, stories, and local Code Connect sources.

| Figma entries | UI v2 disposition |
| --- | --- |
| EditorTreeItem, InspectorPanel, EditorWorkspace, CatalogPicker, AppearanceDialog, DraftItemPicker, and AppearanceOptions | Shared editing surfaces. The first six use the current Figma names in code. The AppearanceOptions master maps to the controlled export. |
| ComponentCustomizer, CustomizerField, CustomizerGroup, DraftRecovery, InlineEditor, LayoutPicker, LookPicker, MediaPicker, PalettePicker, PreviewFrame, PublishVisibilityRow, SearchFilterToolbar, SortableList, ThemeCustomizer, ThemePicker, and WizardStepper | Shared controls with host-owned values, slots, and callbacks. |
| Wizard StepItem, Preview Thumbnail, MediaPicker MediaItem, LayoutPicker Option, ThemePickerOption, and the three CatalogPicker example parts | Rendered by the parent component or supplied through its preview, artwork, and content slots. |
| CollectionEntryEditor, FieldVisibilityEditor, ImportReview, RevisionHistory, and PublicationControls | Current product owners retain validation, schema, recovery, publishing and permissions. Review the presentation for v2 adoption when each host migrates. |
| ThemeLab, ThemeLab Homepage controls, and PortfolioPreview | The homepage and portfolio own the sample content and compose it with the shared theme and preview controls. |

EditorToolbar and assistant components are shared UI v2 dependencies from their existing categories. The editor pass provides the components for the Section Builder and [UIV2-039](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081) to adopt. The consumers still use their existing UI v1 paths. Code Connect templates are local, pending edit access to the Figma component library. See the [editor testing checklist](../testing/manual-testing.md#ui-v2-editors).
