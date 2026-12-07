# Figma library layout and reconciliation history

**Updated:** 2026-12-07. The category map below records the design-review baseline established in the latest Figma work. The original December 5 migration record remains historical evidence. Recount live nodes before a new review; the numbers in this document are scoped observations, not current implementation or publication coverage.

Use the [design index](README.md) to start work. The [final Figma review plan](../../.agents/plans/2026-12-07-figma-final-review-plan.md) owns the five design-review pages. The [React and Code Connect plan](../../.agents/plans/2026-12-07-figma-library-react-code-connect.md) owns source reconciliation and mappings. Do not start a separate execution queue here.

## December 7 UI baseline

The [MyDevStudio UI page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794) is the common visual baseline for the section and page libraries. The following category IDs were recorded in the December 7 engineering plan and Chat review. Category order describes the intended organization, not a requirement to recreate existing masters.

| Category | Figma section ID | Responsibility |
| --- | --- | --- |
| Guides & references | `663:5184` | Reference specimens and usage guidance |
| 00 Foundations | `762:10584` | Tokens, typography, shadcn foundations and shared primitives |
| 01 Buttons & actions | `663:5185` | Buttons, icon actions and CTA controls |
| 02 Cards & presentation | `663:5186` | Cards, variants and linked compositions |
| 03 Forms & fields | `663:5187` | Inputs, selection and form controls |
| 04 Menus & overlays | `663:5188` | Menus, dialogs and overlay interactions |
| 05 Feedback & status | `663:5189` | Feedback, loading, status and empty states |
| 06 Layout & surfaces | `663:5190` | Layout, backgrounds, section shells and PageHeader |
| 07 Planning | `663:5191` | Calendar, board and planning controls |
| 08 Social modules | `709:5418` | Social and related feature compositions |
| 09 Studio & editor | `860:16836` | Studio-specific authoring controls and compositions |
| 10 Display | `945:18379` | Tables, lists, media, timeline, FolderStack and typography |
| 11 Navigation | `945:18382` | Header, Footer, Navbar and profile navigation |
| 12 Chat | `989:37762` | AIComposer, ChatComposer, starters, bubbles, input, typing, companions and ChatWindow |

### Preserved masters and linked reviews

- [PageHeader](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=729-8114) belongs to Layout & surfaces, not Navigation. Its four variants and linked examples were retained during relocation.
- [Header](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=713-5616) and [Footer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=713-5815) retain their canonical reusable masters. Review their actual context, viewport and content properties before making page-specific copies.
- The active Background master is `398:8978`. Do not replace it with a legacy archived Background or delete published assets merely to simplify the canvas.
- Display's FolderStack, Timeline and media masters retain their identities. The [Chat category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=989-37762) preserves editor-specific prompts separately from the shared conversational composer. Its [ChatWindow](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=998-21005) and [theme review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1000-21304) are the reference compositions for chat styling.
- Chat creation reported 18 component families and 103 masters/variants. A later scoped polish preserved 41 existing masters/variants and their property names. These are historical counts for the respective audited batches; do not sum them into an overall UI count.

## December 7 Sections baseline

The [Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=287-7464) expanded from nine to fifteen categories, while preserving the original section masters and approved editorial compositions. Source-extracted designs and layout subfamilies do not automatically imply a new supported renderer or authorable schema.

| Category | Review coverage |
| --- | --- |
| 00 Foundations | SectionHeading, SectionFrame, Background and theme-review specimens |
| 01 Services | Services pilot and editorial layout extensions |
| 02 Identity and text | Hero, About, Profile, headings, text, Team |
| 03 Portfolio | Portfolio compositions, Experience, Projects and Skills |
| 04 Media and editorial | Media states, gallery, posts, Case Study and Article Content |
| 05 Offers and conversion | Pricing, contact, CTA and Calendar Link |
| 06 Work and structured data | Lists, property, social links, timeline and structured collections |
| 07 Interactive sections | Accordion, Tabs and interactive variants |
| 08 Boards and scheduling | Calendar states, published events, weekly calendar, board collection and Kanban |
| 09 Commerce and collections | Product Detail, Collection Grid and Announcement Ticker |
| 10 Education and events | Schedule and weekly sessions; curriculum is an Accordion layout extension |
| 11 Tasks and productivity | Daily Tasks and Weekly Planner |
| 12 Fitness and nutrition | Metrics, agenda, week, workout, meal and reminders |
| 13 Jobs and career | Job Tracker and Public Job Listings |
| 14 Assistant and chat | Owner and visitor Assistant Conversation compositions |

### Recorded structural audit

| Measure                 | Before expansion | After expansion |
| ----------------------- | ---------------: | --------------: |
| Categories              |                9 |              15 |
| Component families      |               84 |             119 |
| Components and variants |              288 |             402 |
| Linked instances        |              837 |           1,429 |

The after-expansion audit reported zero broken or archived master references, top-level and variant overlaps, and out-of-bounds groups in its inspected scopes. It recorded 21 redundant hidden field/button layers archived and removed, 108 legacy layer names normalized, and eight missing tablet variants added. It did not establish the absence of all internal overlaps or verify each responsive composition visually.

### Open review findings

- The [linked theme review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1026-57462) includes Light, Dark and Cyan specimens. Experience and YouTube retained Light surfaces in alternate modes at the end of the session. Reverify and correct compatible bindings without changing the intended artwork or editorial palette.
- CTA, Calendar Link and Tabs retain their editable labels; direct shared-instance replacement was not safe in the observed Figma workflow. Validate property forwarding before replacing them.
- Experience retains its approved role dossier. The FolderStack alternative is a linked proposal, not a mandatory replacement. The eight tablet additions need rendered reflow checks.
- Functional section mockups distinguish owner-only and public-curated content. React authorization, renderer coverage, template application, Storybook and live Code Connect were not verified by the design update.
- The [pre-reconciliation archive](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1022-30705) retains recoverable originals. The Figma call limit interrupted the final theme corrections; keep these issues open in the final review plan.

## December 5 migration record (historical)

The following record is retained from the original December 5 layout snapshot. Its category names and counts describe that revision only. The [December 6 audit report](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-06-figma-ui-coverage-audit.md) provides the subsequent historical source coverage findings; the [audit JSON](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.json) remains the engineering evidence ledger.

### [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794)

The in-place move retained the original source frames, native component sets, node IDs, nested children, text styles, and instances.

| Category group            | Families | Original boards or masters |
| ------------------------- | -------: | -------------------------: |
| 00 · Guides & references  |        5 |                          8 |
| 01 · Buttons & actions    |        6 |                          8 |
| 02 · Cards & presentation |        4 |                          7 |
| 03 · Forms & fields       |       10 |                         17 |
| 04 · Menus & overlays     |        7 |                         11 |
| 05 · Feedback & status    |        8 |                         15 |
| 06 · Layout & surfaces    |        9 |                         13 |
| 07 · App specimens        |        2 |                          4 |
| **Total**                 |   **51** |                     **83** |

**QA:** 8 top-level category groups, 51 named family containers, 83 source items retained, 59 native component sets, 344 native variants, 150 named/style-linked navigation labels, 0 overlaps, 0 clipped items. Background master 398:8978 was recorded under the original `13 · Masters / Background` frame 401:4743 inside the `Background` family container with its 8 variants at the time. The Opus review board 398:8979 was grouped beside the master.

#### Layout at the time

- Each category is a top-level Figma frame, each component family a named subframe/column, and each variant or review specimen is **stacked vertically within its own family**.
- The source elements retained their existing names and Figma node IDs; labels describe the original names.
- Four Sonnet app specimens (Calendar, Board list, Board, Card detail) were grouped in `App specimens`. The existing Pages area was preserved during the move.
- The move excluded Header/Footer, Pages, Components, Icons, Colors, and [Trash / Old Versions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=371-14881).

### [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464)

The previous migration reported 7 category groups, 59 section-family containers, 87 section boards, 37 native component sets, 177 variants; 0 overlaps/clips. All original IDs preserved.

## Review rules

Follow [DESIGN.md](../../DESIGN.md) and the [Design Director execution modes](../../.agents/skills/mydevstudio-design-director/workflows/execution-modes.md). Preserve native component IDs, editable properties, variable bindings and current approved compositions. Review linked instances, responsive geometry, theme modes and visible states; use the current registry and real React behavior for source parity. Record actual verification evidence and blockers in the owning master plan. Do not equate static design specimens with working interactions, authorization or published Code Connect mappings.
