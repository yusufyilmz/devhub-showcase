# Project source map

These are discovery anchors for MyDevStudio and PageForge, not a frozen inventory. Links below were checked against Notion or the live Figma file on December 12, 2026 unless explicitly identified as paths or historical. Re-resolve the current source, exact node and owner on every review. Read only the category and feature documents relevant to the request.

## Notion: scope and acceptance gates

- [UI Package Migration — Master Implementation Plan](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f): mandatory shared decisions; Shared UI ownership, theme, native motion, register, implementation and publication gates. Historical package names in the plan do not define current ownership.
- [Shared UI inventory and migration register](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be): canonical inventory and dispositions. Refresh it rather than counting instances as new families.
- [Reconcile Figma variables and the canonical theme token contract](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) and [Implement missing shared effect tokens and reconcile Figma variable mappings](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4): resolve missing variables, aliases, WEB names, scoped mode behavior and effect-audit exceptions.
- [Planning design review](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a), [Socials design review](https://app.notion.com/p/43131f7bdb56812596ffe216277bd0d7), [Chat design review](https://app.notion.com/p/43131f7bdb5681d9a649eb10336205f2), [Editors & Customizers design review](https://app.notion.com/p/43131f7bdb5681fb8a87c34df5707450): category behavior and evidence. Follow the actual related implementation ticket (for example [Editors implementation](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465)); never infer new approval from historical text.
- [Section Builder — reusable composition, editor and complete section migration](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52): section foundations, composition/templates, integrated token/effect quality gate, Platform Dark catalog default and incremental Services/Gallery/FAQ proof.
- [MyDevStudio Product Requirements and Rollout Plan](https://app.notion.com/p/42b31f7bdb5681bfa0afc50523907a8a): product north star and manual/AI editing flow. Follow its current MVP/launch addendum and affected feature tasks, not historical assumptions.

Use the existing project board as the execution tracker. Use the master plan as shared reference, not a second backlog. Refresh dependencies and statuses from the live pages.

## Figma: live library and examples

File: [mydevstudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio), key `KAr3jKpPrQdfRX4tJ2lR1O`.

| Area | Live discovery anchor |
| --- | --- |
| Foundations | [Foundations · Recovered](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3845-20753) |
| Shared primitives | [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) and [canonical index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903) |
| Scheduling and Planning | [Components / Scheduling & Planning](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20897) |
| Socials | [Components / Socials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20898) |
| Editors | [Components / Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899) |
| Chat | [Components / Chat & AI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20902) |
| Section foundations/templates | [Components / Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-843), followed by the 03.02–03.14 section category pages |
| Platform and Studio | [Marketing & Access](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1196-57982), [Site Editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1196-57985), and live 05.xx Studio and 06.xx Library pages |
| User websites and templates | [Website Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=103-314), then 08.xx templates |
| User applications | 09.xx Apps / Management, Tasks & Productivity, Project Management, Calendar & Scheduling, Fitness & Nutrition, AI & Assistant, Career & Job Management |
| QA and assets | Design QA & Playground and Assets; exclude reference-only masters from the production inventory unless verified otherwise |

**Reference drift:** The old Foundations page `1173:1040` and old effects/motion sections `2615:1401`, `2615:1402` did not resolve in the live file on December 12. Do not reuse those stale links as current evidence. The recovered page exists; live variable collections include Spacing / Density, Radius / Corner radius, Effects / Shadow strength, Effects / Intensity, Motion / Accessibility and Motion / Timing scale. Inspect actual variables and styles even when a canvas reference is missing; do not assume recovery means every old section is restored.

### Approved direction and practical examples

- [Boards](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2774-7072): shared Card-style surfaces and meaningful elevation, Tag status, Badge counts, Progress, separator, icon actions, drag feedback. [Card Comments](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3849-5825) reuses the Socials comments family. Preserve real task behavior and avoid duplicate comments UI.
- [Unified ChatInput](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3951-4232): merge matching contracts, preserve existing variant IDs, keep expanded contextual layout instead of a separate AI family, expose optional context/feedback. [InputGroup](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3951-4231) generalizes ChatInput as a reusable Input + actions composition under Forms; plain Input remains a primitive.
- [Editor form reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3080-48079): follow shared form style and linked native controls. Inspect current layout before applying it elsewhere.
- [Hidden Chat interaction and motion review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2768-3364): historical QA remains accessible, while the component groups contain linked specimens. Verify which behaviors are on masters versus instances; hiding is not proof of implementation or approval.

## Repository: discover before editing

[devhub-showcase](https://github.com/yusufyilmz/devhub-showcase). Read [repository-workflow.md](repository-workflow.md) for the exact document routing and acceptance gates. The shared UI package is named `@mystudio/ui` and its repository directory is `public-packages/ui/`. Read `public-packages/ui/package.json` for its public exports. Shared theme foundations live in `public-packages/ui/src/styles`. Discover the current catalog filenames, scoped instructions, category plan and ledger. Archived implementation is reference material only; do not make it an active destination for new components. The Notion plan and supplied documents may retain historical task IDs or wording; treat those as historical references rather than active package contracts. Prefer the selected checkout over the remotely visible default branch.
