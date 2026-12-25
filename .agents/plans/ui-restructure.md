# **MyStudio UI Package Architecture Migration Plan**

**Scope:** `public-packages/ui`

**Architecture:** Component families

**Objective:** Improve component discoverability, correct misplaced components, consolidate overlapping implementations and establish consistent architectural conventions without unnecessarily breaking existing consumers.

## **1. Target architecture**

```text
public-packages/ui/src/
├── actions/
├── assets/
├── cards/
├── career/
│   ├── cv/
│   └── jobs/
├── chat/
├── collections/
├── data-display/
├── editors/
├── effects/
│   ├── background/
│   ├── celebration/
│   ├── motion/
│   ├── pointer/
│   ├── scroll/
│   ├── surface/
│   └── text/
├── feedback/
├── forms/
├── hooks/
├── icons/
├── inputs/
├── layout/
├── media/
├── navigation/
├── overlays/
├── planning/
├── portfolio/
├── providers/
├── sections/
│   ├── shared/
│   ├── career/
│   ├── commerce/
│   ├── contact/
│   ├── editorial/
│   ├── education/
│   ├── fitness/
│   ├── identity/
│   ├── marketing/
│   ├── planning/
│   ├── social/
│   └── trust/
├── seo/
├── socials/
├── styles/
├── theme/
├── typography/
└── utils/
```

This structure is the architectural direction, not a requirement to create every listed folder. Each destination must be justified by existing component implementations.

The `career/jobs/` destination is conditional on confirming that the existing jobs components are employment related rather than background processing components.

## **2. Architectural principles**

| Principle           | Requirement                                                                     |
| ------------------- | ------------------------------------------------------------------------------- |
| Component families  | Keep related primitives and compositions together                               |
| Component ownership | One canonical location for each reusable component                              |
| Colocation          | Keep tests, stories, types, variants and Figma connections with their component |
| Classification      | Determine ownership from implementation, behavior and dependencies              |
| Minimal nesting     | Introduce subcategories only when justified                                     |
| Public API          | Preserve existing consumer compatibility during migration                       |
| Dependencies        | Generic components must not depend on domain-specific components                |
| Styling             | Preserve existing design tokens and Tailwind conventions                        |
| Consolidation       | Merge only confirmed overlapping implementations                                |
| Scope               | Do not introduce unrelated features or visual redesigns                         |

### **Standard component structure**

```text
cards/
├── card/
│   ├── Card.tsx
│   ├── CardParts.tsx
│   ├── Card.types.ts
│   ├── Card.stories.tsx
│   ├── Card.test.tsx
│   ├── Card.figma.ts
│   ├── card-variants.ts
│   └── index.ts
├── card-group/
├── collection-card/
├── project-card/
└── index.ts
```

Supporting files are optional. Private implementation components should remain with their owning public component.

## **P0. Complete component inventory**

**Priority: Critical**

- **P0.1** Inventory all components, hooks, utilities, providers and supporting modules.
- **P0.2** Read actual component implementations rather than relying on directory names.
- **P0.3** Inspect component props, responsibilities and internal dependencies.
- **P0.4** Identify public components versus private implementation components.
- **P0.5** Identify consumers across applications and packages.
- **P0.6** Identify existing public package exports.
- **P0.7** Identify associated stories, tests and Figma Code Connect files.
- **P0.8** Identify circular dependencies and inappropriate domain dependencies.
- **P0.9** Identify duplicate, deprecated and potentially unused components.
- **P0.10** Produce a complete component migration register.

The migration register should contain:

| Field          | Description                              |
| -------------- | ---------------------------------------- |
| Component      | Component or module name                 |
| Current path   | Existing source location                 |
| Target path    | Proposed canonical location              |
| Responsibility | Actual implementation purpose            |
| Classification | Public, private or compatibility wrapper |
| Consumers      | Known usage locations                    |
| Dependencies   | Relevant architectural dependencies      |
| Decision       | Keep, move, merge, rename or remove      |
| Compatibility  | Existing exports requiring preservation  |
| Reason         | Evidence supporting the decision         |
| Status         | Pending, migrated or verified            |

**Acceptance criteria:** Every existing component has an explicit, evidence-based migration decision before implementation begins.

## **P1. Finalize architecture and conventions**

**Priority: Critical**

- **P1.1** Finalize component families using the P0 inventory.
- **P1.2** Define ownership boundaries between related families.
- **P1.3** Define component folder and file naming conventions.
- **P1.4** Define public export and compatibility policies.
- **P1.5** Define internal dependency restrictions.
- **P1.6** Identify configuration files affected by the migration.
- **P1.7** Record baseline convention, typecheck, test and build results.
- **P1.8** Document the approved architecture.

Pay particular attention to these potentially ambiguous boundaries:

| Families             | Distinction                                                 |
| -------------------- | ----------------------------------------------------------- |
| Actions / Inputs     | Triggering operations versus changing values                |
| Inputs / Forms       | Individual controls versus coordinated forms                |
| Cards / Collections  | Individual card compositions versus managing multiple items |
| Media / Overlays     | Media presentation versus floating interface behavior       |
| Layout / Navigation  | Structural organization versus navigation                   |
| Editors / Inputs     | Content editing experiences versus generic controls         |
| Sections / Portfolio | Authorable content versus portfolio-specific functionality  |
| Effects / Feedback   | Visual behavior versus application status                   |
| Career / Sections    | Career functionality versus authorable career content       |
| Theme / Styles       | Appearance configuration versus CSS foundations             |

## **P2. Actions, inputs and forms**

**Priority: High**

- **P2.1** Audit and reorganize action components.
- **P2.2** Establish the `inputs/` component family.
- **P2.3** Relocate generic input controls from editors and forms.
- **P2.4** Reorganize form compositions and authentication forms.
- **P2.5** Review file upload and media selection components.
- **P2.6** Consolidate overlapping input implementations where justified.
- **P2.7** Update exports, consumers, stories, tests and Figma references.
- **P2.8** Verify the migrated families.

Initial migration candidates:

| Component         | Proposed destination            |
| ----------------- | ------------------------------- |
| `ChoiceTiles`     | `inputs/choice-tiles/`          |
| `SearchBar`       | `forms/search-bar/`             |
| `SiteLoginScreen` | `forms/auth/site-login-screen/` |
| `FileUpload`      | `inputs/file-upload/`           |
| `MediaPicker`     | `inputs/media-picker/`          |

## **P3. Cards, collections and data display**

**Priority: High**

- **P3.1** Keep all card-related components within `cards/`.
- **P3.2** Separate independently reusable card components into their own folders.
- **P3.3** Keep private card implementation details with their owner.
- **P3.4** Review collection, list, table and sorting components.
- **P3.5** Establish the `data-display/` family.
- **P3.6** Relocate misplaced metadata and display components.
- **P3.7** Review overlapping card and collection implementations.
- **P3.8** Consolidate related tag and chip implementations.
- **P3.9** Update integrations and verify the migrated families.

Proposed component destinations:

```text
cards/
├── card/
│   ├── Card.tsx
│   └── CardParts.tsx
├── card-group/
├── collection-card/
└── project-card/

collections/
└── sortable-list/

data-display/
├── avatar/
├── badge/
└── tag/
    ├── Tag.tsx
    └── Chip.tsx
```

`Chip` may retain its own public export even if it shares the canonical implementation folder with `Tag`.

## **P4. Navigation, overlays, feedback and media**

**Priority: High**

- **P4.1** Review navigation components currently located under effects and layout.
- **P4.2** Consolidate navigation component families.
- **P4.3** Review modal, popover and floating interface components.
- **P4.4** Remove non-feedback components from `feedback/`.
- **P4.5** Establish the `media/` component family.
- **P4.6** Review image, video, carousel, gallery and lightbox components.
- **P4.7** Redistribute remaining `displays/` components.
- **P4.8** Remove `displays/` after all components are accounted for.
- **P4.9** Update integrations and verify the migrated families.

Initial migration candidates:

| Component      | Proposed destination                      |
| -------------- | ----------------------------------------- |
| `Navigator`    | `navigation/navigator/`                   |
| `ScrollButton` | `navigation/scroll-button/`               |
| `Avatar`       | `data-display/avatar/`                    |
| `Badge`        | `data-display/badge/`                     |
| `Lightbox`     | `media/lightbox/` or `overlays/lightbox/` |
| `Tooltip`      | `overlays/tooltip/`                       |

Resolve ambiguous ownership based on implementation and consumer behavior.

## **P5. Layout, portfolio and providers**

**Priority: High**

- **P5.1** Review all generic layout components.
- **P5.2** Review `Header` and `PageHeader` responsibilities.
- **P5.3** Review `Footer` and `PageFooter` responsibilities.
- **P5.4** Review page shell and dashboard shell compositions.
- **P5.5** Extract portfolio-specific components from generic layout folders.
- **P5.6** Consolidate portfolio pages, shells and navigation.
- **P5.7** Review portfolio password protection components.
- **P5.8** Consolidate genuinely shared providers.
- **P5.9** Keep domain-specific providers within their owning families.
- **P5.10** Update integrations and verify the migrated families.

```text
layout/
├── header/
├── footer/
├── page-header/
├── page-footer/
└── page-shell/

portfolio/
├── portfolio-shell/
├── portfolio-header/
├── portfolio-footer/
├── portfolio-section/
├── portfolio-password-gate/
└── pages/

providers/
└── ...
```

Do not merge generic and portfolio-specific components unless their actual implementations justify consolidation.

## **P6. Chat, editors, career and planning**

**Priority: High**

- **P6.1** Review all chat component implementations.
- **P6.2** Consolidate related chat component families.
- **P6.3** Review editor-specific components and dependencies.
- **P6.4** Remove generic components from `editors/`.
- **P6.5** Establish the `career/` family.
- **P6.6** Migrate CV components into `career/cv/`.
- **P6.7** Inspect the actual purpose of existing `jobs/` components.
- **P6.8** Migrate employment-related components into `career/jobs/`.
- **P6.9** Classify background processing components separately, if present.
- **P6.10** Review calendar, board, task and scheduling components.
- **P6.11** Update integrations and verify the migrated families.

Review these potential consolidation candidates:

| Components                          | Required investigation                  |
| ----------------------------------- | --------------------------------------- |
| `ChatBubble`, `ChatMessageBubble`   | Responsibilities and rendering behavior |
| `ChatTyping`, `ChatTypingIndicator` | Duplicate functionality                 |
| `ChatStarter`, `ChatStarters`       | Primitive and composition relationship  |
| CV editors and previews             | Shared implementation and ownership     |
| Calendar and scheduling components  | Shared models and presentation logic    |

## **P7. Sections and blocks**

**Priority: High**

- **P7.1** Inventory all components under `section/`, `sections/` and `blocks/`.
- **P7.2** Distinguish structural section components from authorable content.
- **P7.3** Consolidate structural components under `sections/shared/`.
- **P7.4** Organize authorable sections by content family.
- **P7.5** Review each component currently under `sections/preview/`.
- **P7.6** Relocate generic components incorrectly classified as sections.
- **P7.7** Redistribute components currently under `blocks/`.
- **P7.8** Remove obsolete `section/` and `blocks/` directories.
- **P7.9** Verify PageForge section discovery and rendering.
- **P7.10** Verify portfolio section rendering and authoring.
- **P7.11** Update integrations and verify the migrated families.

```text
sections/
├── shared/
│   ├── section-frame/
│   ├── section-heading/
│   ├── section-grid/
│   ├── section-carousel/
│   └── section-accordion/
├── marketing/
├── identity/
├── career/
├── education/
├── commerce/
├── editorial/
├── fitness/
├── planning/
├── contact/
├── social/
└── trust/
```

The existing section data contracts, rendering behavior and authoring capabilities must remain compatible.

## **P8. Effects, motion, theme and foundations**

**Priority: Medium**

- **P8.1** Audit all visual effects and animation implementations.
- **P8.2** Consolidate `motion/` into `effects/motion/`.
- **P8.3** Consolidate background effects under `effects/background/`.
- **P8.4** Review overlapping glow, spotlight, reveal and surface effects.
- **P8.5** Remove navigation and layout components from effects.
- **P8.6** Review theme customizers and appearance components.
- **P8.7** Review typography component ownership.
- **P8.8** Review generic hooks, utilities, assets and icons.
- **P8.9** Colocate component-specific hooks and utilities with their owners.
- **P8.10** Preserve design tokens, CSS variables and reduced motion behavior.
- **P8.11** Update integrations and verify the migrated families.

No visual redesign or token value changes should be introduced as part of this phase.

## **P9. Component consolidation**

**Priority: Medium**

- **P9.1** Review confirmed duplicate implementation candidates.
- **P9.2** Identify the canonical implementation for each duplicate family.
- **P9.3** Preserve distinct behaviors and supported variants.
- **P9.4** Introduce compatibility wrappers where necessary.
- **P9.5** Remove confirmed unused private implementations.
- **P9.6** Update all affected consumers.
- **P9.7** Verify visual and behavioral equivalence.
- **P9.8** Document deprecated exports and their replacements.

Component consolidation must be separate from straightforward file relocation wherever practical. This makes regressions easier to identify.

## **P10. Repository configuration and tooling**

**Priority: Critical**

- **P10.1** Update `repo-cli.json` source folder restrictions.
- **P10.2** Update component generator destinations.
- **P10.3** Update package export generation configuration.
- **P10.4** Update UI catalog discovery and rendering.
- **P10.5** Update Storybook path and title mappings.
- **P10.6** Update design CSS paths.
- **P10.7** Update UI model mappings.
- **P10.8** Update internal dependency boundary tests.
- **P10.9** Add convention tests for the new component families.
- **P10.10** Verify package build entry resolution.
- **P10.11** Verify generated artifacts are reproducible.

### **Proposed&#x20;**`sourceFolders`**&#x20;configuration**

```text
"public-packages/ui/src": [
  "actions",
  "assets",
  "cards",
  "career",
  "chat",
  "collections",
  "data-display",
  "editors",
  "effects",
  "feedback",
  "forms",
  "hooks",
  "icons",
  "inputs",
  "layout",
  "media",
  "navigation",
  "overlays",
  "planning",
  "portfolio",
  "providers",
  "sections",
  "seo",
  "socials",
  "styles",
  "theme",
  "typography",
  "utils"
]
```

Apply the final restrictions only after the inventory confirms all required families and the migration is complete.

## **P11. Public exports and consumer compatibility**

**Priority: Critical**

- **P11.1** Inventory existing public import paths.
- **P11.2** Define canonical component family import paths.
- **P11.3** Preserve existing public exports through compatibility mappings.
- **P11.4** Update DevStudio imports.
- **P11.5** Update DevPortfolio imports.
- **P11.6** Update internal package imports.
- **P11.7** Update Storybook imports.
- **P11.8** Verify Mezatonline compatibility.
- **P11.9** Regenerate package exports and catalogs.
- **P11.10** Verify published package contents and type declarations.

Example canonical imports:

```text
import { Button } from "@mystudio/ui/actions/button";
import { Card } from "@mystudio/ui/cards/card";
import { ProjectCard } from "@mystudio/ui/cards/project-card";
import { Input } from "@mystudio/ui/inputs/input";
import { Avatar } from "@mystudio/ui/data-display/avatar";
import { SortableList } from "@mystudio/ui/collections/sortable-list";
```

Avoid maintaining duplicate implementations solely for backward compatibility. Compatibility exports should reference the canonical implementation.

## **P12. Figma, Storybook and documentation**

**Priority: High**

- **P12.1** Update affected Figma Code Connect source paths.
- **P12.2** Preserve existing Figma component identities and node IDs.
- **P12.3** Update the Figma migration register.
- **P12.4** Update Storybook component organization.
- **P12.5** Preserve existing Storybook story IDs where practical.
- **P12.6** Update `DESIGN.md`.
- **P12.7** Update repository convention documentation.
- **P12.8** Update the `using-mystudio-ui` skill.
- **P12.9** Update the `design-implementation` skill.
- **P12.10** Update component creation skills and templates.
- **P12.11** Regenerate `AGENTS.md` and component catalogs.
- **P12.12** Verify documentation links and source references.

Figma components should not be recreated simply because their corresponding source files moved.

## **P13. Final verification**

**Priority: Critical**

- **P13.1** Verify every migration register entry.
- **P13.2** Verify no obsolete component directories remain.
- **P13.3** Verify no unresolved imports remain.
- **P13.4** Verify no new circular dependencies exist.
- **P13.5** Verify component exports and package declarations.
- **P13.6** Verify component tests and stories.
- **P13.7** Verify both application builds.
- **P13.8** Verify Storybook production build.
- **P13.9** Verify external consumer compatibility.
- **P13.10** Record exact verification results and remaining limitations.

### **Verification commands**

```text
pnpm generate:exports
pnpm generate:catalogs
pnpm generate:agents-md

pnpm check:conventions
pnpm check:conventions:errors
pnpm check:docs
pnpm check:links --no-external

pnpm typecheck
pnpm test:unit

pnpm build:devstudio
pnpm build:devportfolio

pnpm check
pnpm verify
```

Also execute the repository's existing UI package and Storybook build commands after confirming their exact script names.

## **Implementation order**

P0

Component inventory

P1

Architecture and conventions

P2–P4

Generic component families

P5–P6

Layout and domain families

P7

Sections and blocks

P8

Effects and foundations

P9

Component consolidation

P10–P11

Tooling and public API

P12

Figma and documentation

P13

Final verification

## **Definition of done**

The migration is complete when every component has a justified canonical location, related components are discoverable within the same family, obsolete directories are removed, existing consumers remain compatible, Figma connections and Storybook stories are preserved, and repository verification passes.

**Important implementation constraint:** Do not perform the migration as one massive file move. Complete it family by family, updating imports, exports, tests, stories and Figma references within each batch.

dedicated migration phase

## **1. Current theme structure**

```text
theme/
├── __mocks__/
├── appearance/
├── apply/
│   ├── page/
│   └── scope/
├── pickers/
├── preview/
├── provider/
│   └── labels/
├── theme-toggle/
└── variables/
```

The main issue isn't the number of folders. It's that several components have responsibilities that don't match their current location.

## **2. Problems found in the implementations**

| Component                          | Actual responsibility                          | Decision                         |
| ---------------------------------- | ---------------------------------------------- | -------------------------------- |
| `AppearanceCustomizer`             | Controlled appearance customization interface  | Keep in appearance               |
| `AppearanceDialog`                 | Dialog containing appearance controls          | Keep in appearance               |
| `AppearanceOptions`                | Connects appearance controls to theme state    | Keep in appearance               |
| `ControlledAppearanceOptions`      | Controlled appearance settings                 | Keep in appearance               |
| `CompanionSettings`                | Manages assistant companion layout             | Move to chat                     |
| `ColorPicker`                      | Manages brand and companion color preferences  | Keep in theme, consider renaming |
| `PalettePicker`                    | Palette selection and custom color controls    | Keep in theme pickers            |
| `ThemePicker`                      | Selects portfolio themes using choice tiles    | Keep in theme pickers            |
| `ThemeDemoPicker`                  | Controls portfolio theme previews              | Move to theme preview            |
| `ThemePreviewBlock`                | Composes a card, section and portfolio preview | Review moving to portfolio       |
| `PreviewTheme`                     | Preview context, provider and scoped frames    | Reorganize within preview        |
| `ThemeChoices`                     | Theme selection using toggle controls          | Keep in theme pickers            |
| `ThemeScopeProvider`               | Applies scoped theme attributes                | Keep in theme infrastructure     |
| `ThemeProvider`                    | Manages theme state and preferences            | Keep in theme                    |
| `AppearanceConfigProvider`         | Provides appearance configuration and labels   | Keep in theme                    |
| `ThemeModeSwitch`                  | Light, dark and system mode selection          | Keep in theme controls           |
| `ThemeSettingsToggle`              | Theme controls and appearance dialog trigger   | Keep in theme controls           |
| `PortfolioAppearanceDialogContent` | Appearance dialog composition                  | Move to appearance               |

### **Particularly important findings**

`ColorPicker`**&#x20;is not a generic color picker.**

Its actual type is:

```text
export type ColorPreference = "brand" | "companion";
```

It depends on theme scope and preference infrastructure. Moving it directly into `inputs/color-picker/`, as originally proposed, would be incorrect.

I would consider naming it `ThemeColorPicker` internally while preserving the existing public export.

`CompanionSettings`**&#x20;creates an inappropriate dependency.**

It imports:

```text
import { useCompanionLayout } from
  "../../chat/agent-companion/layout-storage";
```

The theme package shouldn't own assistant layout settings. Instead, the appearance interface could accept an optional settings slot that the consumer supplies.

`ThemePreviewBlock`**&#x20;is not purely a theme component.**

It imports `PortfolioPreview`, `Card`, `Section` and `SectionHeading`. It is a higher level composition that demonstrates portfolio themes rather than managing theme infrastructure.

## **3. Proposed theme structure**

Following our component families approach, I would organize it like this:

```text

theme/
├── appearance/
│   ├── appearance-customizer/
│   │   ├── AppearanceCustomizer.tsx
│   │   ├── AppearanceCustomizer.stories.tsx
│   │   ├── AppearanceCustomizer.figma.ts
│   │   └── index.ts
│   ├── appearance-dialog/
│   │   ├── AppearanceDialog.tsx
│   │   ├── PortfolioAppearanceDialogContent.tsx
│   │   └── index.ts
│   ├── appearance-options/
│   │   ├── AppearanceOptions.tsx
│   │   ├── ControlledAppearanceOptions.tsx
│   │   ├── AppearanceSteps.tsx
│   │   ├── AppearanceToolbar.tsx
│   │   ├── EffectOverrides.tsx
│   │   ├── ModeField.tsx
│   │   ├── PreferenceField.tsx
│   │   ├── categories.ts
│   │   ├── search.ts
│   │   ├── appearance-options.css
│   │   └── index.ts
│   └── index.ts
│
├── controls/
│   ├── theme-toggle/
│   ├── theme-mode-switch/
│   └── index.ts
│
├── pickers/
│   ├── theme-color-picker/
│   ├── palette-picker/
│   ├── portfolio-theme-picker/
│   ├── theme-choices/
│   └── index.ts
│
├── preview/
│   ├── preview-theme/
│   │   ├── PreviewTheme.tsx
│   │   ├── preview-theme.css
│   │   └── index.ts
│   ├── theme-demo-picker/
│   └── index.ts
│
├── provider/
│   ├── theme-provider/
│   │   ├── ThemeProvider.tsx
│   │   ├── theme-context.ts
│   │   ├── theme-store.ts
│   │   ├── useAppearance.ts
│   │   ├── useThemeStore.ts
│   │   └── index.ts
│   ├── appearance-config-provider/
│   │   ├── AppearanceConfigProvider.tsx
│   │   ├── appearance-config-context.ts
│   │   └── index.ts
│   └── index.ts
│
├── scope/
│   ├── ThemeScopeProvider.tsx
│   ├── attributes.ts
│   ├── context.ts
│   ├── types.ts
│   └── index.ts
│
├── runtime/
│   ├── apply-theme.ts
│   ├── bootstrap-script.ts
│   ├── theme-record.ts
│   └── index.ts
│
├── variables/
│   ├── attributes.ts
│   ├── effects.ts
│   ├── labels.ts
│   ├── options.ts
│   ├── portfolio-themes.ts
│   ├── preferences.ts
│   ├── presets.ts
│   ├── sections.ts
│   ├── update.ts
│   └── index.ts
│
├── __mocks__/
└── index.ts

```

Tests, stories and Figma files should move alongside their corresponding components. I've omitted most of them from this tree for readability.

## **4. Components moving outside theme**

```text
chat/
└── agent-companion/
    └── companion-settings/
        ├── CompanionSettings.tsx
        ├── CompanionSettings.stories.tsx
        └── index.ts

portfolio/
└── portfolio-preview/
    └── theme-preview-block/
        ├── ThemePreviewBlock.tsx
        ├── ThemePreviewBlock.stories.tsx
        ├── ThemePreviewBlock.test.tsx
        └── index.ts
```

The `ThemePreviewBlock` destination should be confirmed against its consumers before migration.

## **5. Theme versus styles**

I would establish a clear distinction between these two families.

`theme/`

Runtime appearance management

- Theme providers
- Theme state
- Appearance settings
- Theme pickers
- Theme previews
- Theme preferences
- Theme application
- Scoped themes

`styles/`

Design system foundations

- CSS variables
- Design tokens
- Color definitions
- Spacing definitions
- Typography definitions
- Shadow definitions
- Tailwind integration
- CSS utilities

I would keep theme-specific providers, hooks and utilities within `theme/` rather than scattering them across the root `providers/`, `hooks/` and `utils/` directories.

This is consistent with our decision to keep related components together.

## **6. Dependency architecture**

Proposed dependency direction. Lower level theme infrastructure should not depend on appearance UI or application-specific compositions.

The theme infrastructure should not depend directly on chat, portfolio page compositions or application-specific settings. Higher level theme UI can use generic cards, inputs, overlays and typography.

## **7. Additional migration phase**

I would insert the following phase after P8 in our existing architecture plan.

### **P8A. Theme architecture and component reorganization**

**Priority: High**

- **P8A.1** Inventory all theme components, providers, hooks, utilities, CSS and public exports.
- **P8A.2** Inspect the actual responsibilities and consumers of each theme component.
- **P8A.3** Establish boundaries between theme UI, runtime, state, scope, variables and styles.
- **P8A.4** Reorganize appearance components into individual component families.
- **P8A.5** Keep private appearance controls colocated with their owning component.
- **P8A.6** Consolidate theme toggles and mode switches under `theme/controls/`.
- **P8A.7** Reorganize theme pickers into individual component folders.
- **P8A.8** Review renaming `ColorPicker` to `ThemeColorPicker`, preserving compatibility.
- **P8A.9** Move `ThemeDemoPicker` into the preview family.
- **P8A.10** Review and relocate `ThemePreviewBlock` based on its consumers.
- **P8A.11** Move `CompanionSettings` into the chat family.
- **P8A.12** Remove direct assistant dependencies from theme appearance components using composition or configuration.
- **P8A.13** Reorganize theme providers and their associated hooks and stores.
- **P8A.14** Separate scoped theme application from page theme runtime.
- **P8A.15** Review variables, preferences, presets, labels and attribute utilities.
- **P8A.16** Investigate duplicate theme attribute handling between scope and variables.
- **P8A.17** Review dependencies between theme and styles.
- **P8A.18** Preserve existing CSS tokens, appearance values and visual behavior.
- **P8A.19** Verify server rendering, hydration and theme bootstrap behavior.
- **P8A.20** Verify nested theme scopes and live theme previews.
- **P8A.21** Verify theme preference persistence and reset behavior.
- **P8A.22** Preserve existing public exports.
- **P8A.23** Update Storybook stories and Figma Code Connect references.
- **P8A.24** Update catalogs, generators, conventions and documentation.
- **P8A.25** Verify DevStudio, DevPortfolio and Mezatonline compatibility.
- **P8A.26** Add dependency boundary tests for theme infrastructure.
- **P8A.27** Execute theme tests, typechecks and application builds.

### **Acceptance criteria**

| Requirement            | Expected outcome                                      |
| ---------------------- | ----------------------------------------------------- |
| Component organization | Clear ownership and discoverability                   |
| Theme infrastructure   | Independent of application-specific UI                |
| Assistant settings     | No direct dependency from theme to assistant settings |
| Design tokens          | Unchanged                                             |
| Theme persistence      | Unchanged                                             |
| Scoped themes          | Fully functional                                      |
| SSR and hydration      | No new theme flashing or hydration errors             |
| Public exports         | Backward compatible                                   |
| Figma connections      | Preserved                                             |
| Storybook              | All affected stories functional                       |

**My recommendation is to keep&#x20;**`theme/`**&#x20;as a self-contained component family.** Don't distribute its components into generic inputs, providers, overlays and hooks simply because they use those patterns.

I've inspected the theme directory and component source declarations and dependencies from the uploaded archive. The proposed structure is grounded in those findings, but exhaustive consumer analysis, duplicate detection and runtime verification remain pending. No source files have been modified yet.
