# UI token, effect and shadow audit

Use this plan for one component, family, composition or category at a time. Start with **reuse**, then check the owning surface, its nested parts and a real use of the component. Forms was the first category reviewed on December 12, 2026.

`pnpm check:ui-effects` compares current components against the [saved component effects](../../.config/ui-effects-component-baseline.json) from the previous library. Keep this baseline fixed when updating current styles.

## Active UI plans

Choose the plan that owns the master. Use this same audit for every plan. Each plan tracks its own progress and links to the existing Notion tasks.

| Plan | Scope |
| --- | --- |
| [Design Library](../../.agents/plans/2026-12-12-ui-design-library.md) | Shared foundations, controls, effects, assets and reusable components |
| [Sections](../../.agents/plans/2026-12-12-ui-sections.md) | Structure, compositions, templates and Section Builder handoff |
| [Editors & Customizers](../../.agents/plans/2026-12-12-ui-editors.md) | Appearance, layout choices, outline, canvas, inspectors and builder integration |
| Chat and AI | Conversation, composer, assistant and companion presentation |
| [Socials](../../.agents/plans/2026-12-12-ui-socials.md) | Activity, comments, reactions, notifications and messages |
| Planning | Calendar, week selection, availability, boards and Fitness examples |

## 0. Define the scope

Record the target link, page and node IDs, family, owner, task, allowed edits, exclusions and baseline revision. Use the existing [migration register](../../public-packages/ui/docs/figma/ui-migration-register.csv) for UI work. The checklist at the end is reusable. Keep batch results with the owning task.

| Scope | Allowed work |
| --- | --- |
| Review only | Inspect and report. Capture evidence before proposing a change. |
| Figma only | Edit only the specified masters and eligible instances. Use code as a reference. |
| React only | Edit only the specified sources, stories and tests. Record any design discrepancy. |
| Paired | Check the approved design and rendered implementation separately. Change each side only within its authorized scope. |

Use the [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) for shared components even when the target lives on another page. Verify the current IDs. These are example starting points.

| Design Library layer | React folder under `public-packages/ui/src` | Check first |
| --- | --- | --- |
| [Overlays](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118844) | `overlays` | Menu, dialog and panel surfaces, clipping and keyboard focus |
| [Layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118854) | `layout` | Density, responsive gaps, raised surfaces and resize handles |
| [Feedback](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118849) | `feedback` | Floating toast versus inline feedback, contrast and motion |
| [Display & Media](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118864) | `displays` | Media and player frames, nested elevation, Lightbox navigation, density and overflow |
| [Collections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3374-22068) | `collections` | Folder tabs and sheets, unclipped Masonry card shadows |

For local work, check `pwd`, `git rev-parse --show-toplevel`, `git branch --show-current`, `git status --short` and both diffs. Preserve staged, unstaged and untracked work. Read the applicable instructions. Before editing UI code, use the Storybook `component-docs` and `write-stories` skills. Leave staging, commits and publication to explicit authorization.

Assign one owner per folder for parallel reviews. Coordinate Figma calls through one owner and run `use_figma` calls sequentially. Preserve IDs, keys, property names, variants, swaps, overrides and prototype links. Keep documentation and reference specimens read-only. Do not detach, recreate, rename or delete components, styles, variables or pages. Route missing assets, shared theme changes and out-of-scope master fixes to their owners.

## 1. Check the Design Library for reuse

1. Break the target into visible parts and behaviours. For each part, search the [canonical index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903) and the live Design Library by purpose, aliases and component properties. Follow nested and swapped instances to their main component and parent set. Guard a missing parent. Check other categories before declaring a gap.
2. Cross-check the [UI catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index), [public exports](../../public-packages/ui/package.json), owning `index.ts`, component, styles, stories, tests and consumers. Compare slots, states, accessibility and responsive behaviour. A name match or a separate folder alone proves little.
3. Record **part → master and variant IDs → public export or parent slot → decision and reason**. Reuse an existing variant first, then compose existing primitives. Keep subcomponents with their owner, such as [Sidebar controls](../../public-packages/ui/src/navigation/sidebar/index.ts). If the contract falls short, report the exact missing state or slot and owner before proposing an extension or a new family.
4. Distinguish standalone masters, variants, helpers, compositions, legacy aliases, duplicates, design-only references and code-only behaviour. Inspect compositions even where the target has no local sets. Record any replacement candidate and its consumers before considering retirement.

For icons, verify the glyph, size, stroke, colour, contrast and accessible name in context. Keep decorative icons hidden from assistive technology. Check icon swaps on the parent. Individual glyphs require no Code Connect mapping.

### Capture the baseline

Use the [extraction workflow](../../public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check). For example, `node public-packages/devtools/mystudio/design-library/figma-design-library.mjs --effects "Overlays"` emits a script to run with `use_figma`. Use `--page` for another page and narrow large reads by family, variant and layer range. Check for truncation. Inspect standalone layers and overrides outside the extractor's master inventory separately.

Capture before screenshots and exact layer values for each affected set or standalone component. Record the state, content, width, mode IDs, variable aliases, style IDs, instance scale, overrides, visible and hidden children, layer order, Auto Layout, fill/hug/fixed sizing, constraints and clipping. Compare the same fixture in Storybook when applicable. Mark unavailable evidence **Not verified**.

Pilot one representative family with a nested surface and meaningful states. Verify the pilot before expanding to related families. Review shared primitives before their consumers, then compositions, compatibility cases and a fresh scan of the original scope.

## 2. Tokens in code

Match the semantic role and measured value in the active scope. Preserve intentional geometry and note any mismatch.

| Look for | Replace with |
| --- | --- |
| Arbitrary type, line height, radius or padding | Match the type scale, spacing-based leading (`leading-4.5` for 18px at a 16px root), radius and spacing tokens when equivalent. |
| Density-based gaps, padding and margins such as `gap-(--spacing-xs)`, `px-3`, `py-1`, `mt-4` | `gap-xs`, `px-sm`, `py-xs`, `mt-md` |
| Hex, `rgb()` or palette colours (`bg-white`, `text-gray-500`) | Semantic utilities such as `bg-card`, `bg-background`, `border-border`, `border-input`, `text-muted-foreground` and `bg-primary` |
| Classes that don't exist, such as `gap-x-lg` | `gap-x-(--spacing-lg)` |

Keep a value when no token matches it (for example fixed 6px padding or `min-h-[43px]`) and list it in the report. Avoid rounding typography or geometry just to remove an arbitrary value.

### Spacing conversions

Use the exact utilities declared in [spacing-utilities.css](../../public-packages/ui/src/styles/tokens/sizing/spacing-utilities.css). Convert both `gap-(--spacing-md)` and `gap-[var(--spacing-md)]` to `gap-md`. Apply the same rule to every supported padding and margin direction. Keep responsive prefixes, state variants and selectors. Write complete class names in static maps so Tailwind finds them.

| Prefix           | Available suffixes                              |
| ---------------- | ----------------------------------------------- |
| `gap`, `p`       | `xs`, `s`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl` |
| `px`, `py`       | `xs`, `s`, `sm`, `md`, `lg`, `xl`               |
| `pt`, `mt`, `mb` | `xs`, `s`, `sm`, `md`, `lg`                     |
| `pb`, `mx`, `my` | `xs`, `sm`, `md`, `lg`                          |
| `m`              | `xs`, `sm`, `md`, `lg`, `xl`                    |

For density-aware spacing, match the comfortable value in [spacing.css](../../public-packages/ui/src/styles/tokens/sizing/spacing.css). At a 16px root, 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px map to `xs` / `s` / `sm` / `md` / `lg` / `xl` / `2xl` / `3xl`. Keep the variable form for missing combinations such as `gap-y-(--spacing-sm)`, `pb-(--spacing-s)` and `ml-(--spacing-md)`. Preserve zero, auto, fixed geometry, deliberate offsets and sizes without an exact match.

Use the [shared class merger](../../public-packages/ui/src/styles/cn.ts) for named spacing and caller overrides. Check computed styles at compact, comfortable and spacious densities. Verify that `gap-0`, `p-0` and axis-specific spacing still win. Check for clipping, overflow and changes to hit targets.

## 3. Compare Figma bindings with the active theme

Use a [scoped Figma lookup](../../public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame) for each relevant layer's collection, variable ID, alias chain, mode and WEB binding. Compare the resolved value with the [theme sources](../../public-packages/ui/src/styles/tokens/index.css) and actual computed style. Verify the default, an inherited value, a local override and its removal.

| Area | Figma checks | Theme and browser checks |
| --- | --- | --- |
| Colour | Use Theme for Platform or Studio, Mode for Light or Dark and Brand for the primary and focus colors. Check text, fills, strokes, icons and gradient stops. | `data-theme`, `data-mode`, `data-brand`, `data-accent`, `data-portfolio-theme` and applicable surface or companion settings. Pair `background`, `card`, `popover`, `primary` and `muted` with their correct foregrounds. Check `border`, `input`, `ring` and status roles. |
| Typography | Inspect mixed ranges separately. Check text styles, family, weight, size, line height, letter spacing and root scale. | `data-font`, `data-font-size`, `data-scale`, `data-weight`, `data-line-height`, `data-tracking`. Check `--font-*`, `--text-*`, `--tracking`, wrapping, truncation, baseline and intentional display type. |
| Layout | Spacing on horizontal and vertical padding, gaps, rows, grids and responsive groups. Inspect negative offsets and zero gaps. | `data-spacing`, `data-container-size` (preference `container`), min/max width, wrapping, stacking and overflow. Test the actual parent width as well as the viewport. |
| Corners and outlines | Radius per corner and Border / Width per side. Preserve asymmetric corners, pills, circles, image masks, fixed strokes and borderless states. | `data-radius` → `--radius-scale`, `--radius-*`. `data-border` → `--border-width`. Check inside strokes and focus outlines independently. |
| Surface | Shadow, Effects / Backdrop blur, Effects / Perspective and Opacity / Level. Check gradient direction, transparency and blending. | `data-shadow` → `--shadow-level`, `data-blur` → `--blur-level`, `data-opacity` → `--opacity-level`, `data-perspective` → `--perspective`. Check `data-gradient` separately from decorative gradient inputs. |

When Figma edits are authorized, use `setBoundVariableForPaint` for eligible paints. Read back opacity, visibility and blend mode in Light and Dark. Preserve artwork, images, translucent overlays and nearly transparent blur layers. Keep the original paint if a binding changes alpha. Investigate `scaleFactor ≠ 1` against the real size variant and its consumers before changing any scale.

Use the [shared appearance lists and types](../../public-packages/ui/src/theme/variables/options.ts) and [Appearance controls](../../public-packages/ui/src/theme/appearance/index.ts). Check `appearanceOptions`, `AppearanceValue` and `AppearanceValues` for supported saved values. Test nested [ThemeScopeProvider](../conventions.md#scoped-themes) and portalled content with `useThemeScope()`. Verify siblings, the document root and saved preferences stay unchanged during a local preview.

### Effects and motion inputs

Compare the live [Effect Variables & Motion Preferences](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3168-35248), `effectGroups`, `effectOptions`, [DESIGN.md values and units](../../DESIGN.md#effects-and-motion-variables) and [Effects Showcase](http://localhost:6006/?path=/story/ui-effects-effects-showcase--default). Recount when these sources change.

The December 12 check found 46 configurable inputs in 11 groups. For each suffix below, check **both** `--effect-<suffix>` and `data-effect-<suffix>`. For example, `data-effect-glow-blur="14px"` overrides `--effect-glow-blur` locally. Test one value at a time against the recipe that consumes it.

| Group | Suffixes | What to inspect |
| --- | --- | --- |
| Glow | `glow-color`, `glow-opacity`, `glow-blur`, `glow-spread` | Theme alias, alpha and halo clipping |
| Ambient shadow | `ambient-shadow-opacity`, `ambient-shadow-blur`, `ambient-shadow-y`, `ambient-shadow-spread` | Offset, spread and contrast independently of standard elevation |
| Materials | `glass-opacity`, `frosted-opacity`, `translucent-opacity`, `glass-blur`, `frosted-blur`, `glass-border-opacity` | Transmitted backdrop, blur, edge and text contrast |
| Gradient | `gradient-angle`, `gradient-opacity` | Direction, stops and transparency |
| Border | `border-width`, `beam-width`, `beam-intensity`, `shine-opacity` | Decorative edge, separate from structural `--border-width` |
| Pattern | `pattern-size`, `pattern-gap`, `pattern-opacity` | Pitch, tint and scaling |
| Mask | `mask-size`, `mask-position`, `mask-feather` | Visible area, falloff and responsive crop |
| Motion | `motion-duration`, `motion-easing`, `motion-delay`, `motion-stagger`, `motion-translate`, `motion-scale`, `motion-rotate`, `motion-tilt`, `motion-perspective` | Timing, sequence and transform at start, midpoint and end |
| Scroll | `parallax-speed`, `reveal-distance` | Viewport trigger, direction, distance and static fallback |
| Spring | `spring-stiffness`, `spring-damping`, `spring-mass` | Driver inputs where a spring actually runs |
| Motion accessibility | `allow-motion`, `allow-parallax`, `allow-pointer-effects`, `allow-continuous`, `duration-multiplier`, `distance-multiplier` | Permission switches, reduced motion and input device |

The first 40 inputs follow **Effects / Intensity**. Test `data-effect-intensity` at `none`, `subtle`, `balanced` (default) and `expressive`. The last six follow **Motion / Accessibility** independently. Unset inherits, while None explicitly selects the preset without decoration. Test reset, zero and explicit overrides separately. Preserve units for lengths, angles, percentages and time. Switches use `"0"` or `"1"`. Verify fallback to presets in browsers without typed CSS `attr()`.

### Additional theme values

Check only relevant recipes. A Figma WEB binding alone does not establish a saved setting or a working CSS effect.

| Source | Values to trace |
| --- | --- |
| [Shared recipe values](../../DESIGN.md#shared-recipe-values) | `--effect-glass-color`, `--effect-glass-border-color`, `--effect-gradient-start`, `--effect-gradient-end`, `--effect-beam-duration`, `--effect-beam-track-opacity`, `--effect-beam-rest-angle`, `--effect-shine-angle`, `--effect-shine-strength`, `--effect-shine-duration`, `--effect-shine-easing`, `--effect-shine-color`, `--effect-reflective-opacity`, `--effect-iridescent-angle`. These 14 have no individual saved preference. |
| Effects / Surfaces | `--floating-glass-*` including highlight and shadow layers, `--button-glow-*`, `--background-pattern-dot-*`, `--background-pattern-grid-spacing`, `--background-pattern-line-width`, `--background-effect-wash-duration`, `--text-gradient-duration`, `--marquee-duration`, `--crossfade-duration` |
| Effects / Background effect, Background image, Lighting and Mask | `--background-effect-tint`, `--background-effect-tint-soft`, `--background-effect-tint-fade`, `--background-effect-detail`, `--background-image-opacity`, `--background-image-duration`, `--lighting-strength`, `--lighting-falloff`, `--mask-solid`, `--mask-clear` |
| Motion / Timing scale and Easing preference | `--transition-fast`, `--transition-base`, `--transition-medium`, `--transition-smooth`, `--transition-slow` (150, 200, 300, 400, 500ms), `--easing-standard`, `--easing-emphasized`, `data-ease` and `--ease-in-out` |
| Motion / Transition preference and Animation preference | `data-transition`, `--transition-duration`, `--transition-ease`, `--motion-scale` for functional motion. `data-animation`, `--anim-speed`, `--anim-ease`, `--motion-decor` for decoration. The transform scale `--effect-motion-scale` serves a different purpose. |

**December 12 reconciliation.** The 56 intensity and nine accessibility variables include 46 editable settings and 15 other WEB bindings. Four have no WEB binding (shadow X offset, reduced-motion flag and two preview switches). The shared [ambient color](../../DESIGN.md#ambient-shadow) resolves foreground and opacity once. `--spacing-section-gutter-compact` follows density at 16/20/24px. Use it only where Figma binds that gutter. The Compact Section master uses `spacing/lg`.

## 4. Effects in code

1. Use [theme shadows](../../public-packages/ui/src/styles/tokens/appearance/shadow.css) from `shadow-xs` through `shadow-lg` for adjustable elevation. They scale with `--shadow-level`. The legacy `shadow-2xs` primitive has fixed opacity. Floating Navigation panels use the [shared XL recipe](../../public-packages/ui/src/navigation/menu-styles.ts). Lightbox uses `shadow-xl` in both sources. Cap ordinary elevation at `shadow-lg`.
2. Replace raw elevation only when a theme utility preserves the approved treatment. Keep token-based inset rings, intentional primary glows and directional Sheet and Drawer shadows. Verify `shadow-none` and any other explicit opt-out.
3. Trace the selected recipe in [effect recipes](../../public-packages/ui/src/styles/tokens/effects/index.css) and its timing in [motion.css](../../public-packages/ui/src/styles/tokens/motion.css). Use `data-material`, `data-elevation`, `data-fill`, `data-border-effect`, `data-mask`, `data-lighting`, `data-background-effect` and `data-background-image` where supported. Inspect pseudo-elements, stacking, masks and pointer interception. Avoid copying recipes into component CSS.
4. Check the actual consumer of each value. For example, `data-elevation="ambient"` uses intensity inputs, while `shadow-md` uses shadow strength. Vary one axis at a time. A computed variable with no visible effect needs investigation.

## 5. Effects in Figma

1. Inspect the complete effect stack, including inherited effects, instance overrides, inner and drop shadows, background and layer blur, glow and lighting. Group raw effects without `effectStyleId` by type, colour, alpha, offset, blur, spread, blend mode, visibility and order.
2. Match existing `shadow/xs` through `shadow/lg`, directional `shadow/panel/<edge>` and `Background/blur/*` styles to the **whole** treatment. Preserve gradients, overlays, patterns, textures, clipping masks and shaders. Never replace a composite stack with a shadow alone. Report a missing composite style or unsupported field. Leave `Proposed Effects` unpromoted.
3. Inspect the style's own bindings and compare resolved layers across modes. The December 12 Editors check confirmed that Figma `shadow/xs` through `shadow/lg` follow strength in Light and Dark. All 32 combinations matched the bound color opacity, including zero at None. The four directional panel styles still have no direct color bindings. Check CSS separately.
4. The approved master governs the design. Document intentional runtime differences, including Navigation, Calendar and VideoPlayer. Keep those masters intact. Lightbox uses `shadow/xl` in both sources.

## 6. Which components need a shadow

Find the visible surface that owns the content. Use one elevation treatment per surface, including when that treatment has several layers. Check for missing, duplicated, excessive and misplaced elevation even when no raw values remain. Keep shadows outside media masks. Check every clipping ancestor and preserve focus rings independently.

Keep layout wrappers, backgrounds, full-bleed artwork, editorial text and inline rows flat by default. Inspect contained panels, raised previews and floating controls independently. Use the existing control or card variant inside a composition. Add interactive elevation only for supported interactions. These examples describe current UI choices.

| Component kind | Shadow |
| --- | --- |
| Input, including its multiline variant | One `md` on the visible field. Unstyled controls inside ChatInput stay flat. |
| Standalone Textarea, select trigger, checkbox, unchecked radio, OTP digit, date dropdown | `xs` |
| SearchBar with filters | Frame `xs`, field `md`, Chip `sm` |
| AgentAvatar, AssistantFeedbackItem and AgentCompanion | Avatar `md` when thinking or writing and `sm` otherwise. Feedback item `xs`. The companion notice owns `md`. |
| LookPicker and PreviewFrame | Picker `md`, frame `lg` |
| SortableList | Panel `sm`, dragged row `lg` until drop or cancellation |
| AppearanceCustomizer | Outer panel `sm`, appearance categories `xs` |
| Slider thumb, switch thumb, resize handle | `sm` (resize handle `xs`) |
| [DatePicker](../../public-packages/ui/src/forms/calendar/DatePicker.tsx) | Picker `lg`, [schedule](../../public-packages/ui/src/planning/event-calendar/EventCalendar.tsx) `md` by request. Figma uses `sm`. The inner dropdown controls keep `xs`. |
| Standalone cards, including metric, project and all surfaced catalogue states | `md` |
| Standalone Media, VideoPlayer and valid IFramePreview | One `lg` on the visible surface. Keep nested media and captions flat. VideoPlayer overrides the smaller design shadow by request. |
| CodeBlock and LocationMap viewport | `sm` |
| Lightbox | `xl` on the borderless panel. The media stage touches both sides. |
| FolderStack | `md` on tabs, `lg` on the active sheet and `sm` on reset |
| Masonry | Raise direct `md` cards to `lg`. Keep columns unclipped and preserve flat content. |
| Floating Navigation panels and their context menus | `xl` with stronger contrast in dark mode |
| Floating Overlays including popovers, dropdown and context menus, menubar panels, submenus, hover cards, tooltips and standalone Command | `lg` |
| Select list, default and enhanced Paper | `md` |
| Glass Paper | `lg` with background blur |
| Floating and compact Toast | `lg` |
| Avatar, inline Toast and Alert | `md` |
| Tag and Chip | `sm` on the shared label surface |
| Banner | `xs` |
| EmptyState icon tile | `sm` |
| Interactive card lift on fine-pointer hover and keyboard focus | `lg` |
| Dialog, alert dialog, command dialog, elevated and glass cards | `lg` |
| Sheet and Drawer | `shadow/panel/<edge>` in [panel.css](../../public-packages/ui/src/overlays/panel.css) with a 50% black backdrop |
| List rows, table cells, tabs, badges, ghost and link buttons, nav links, inline content, ghost, quiet and minimal cards | none |

Solid buttons follow the existing Button styles. Preserve the floating Header's composite effects and Paper's highlight glow. Keep nested menu rows and command lists inside dialogs from adding a second shadow. At Soft strength, `shadow-md` uses a 2px vertical offset, 4px blur and 8% opacity. `shadow-lg` uses 5px, 10px and 12%. The `--shadow-level` multipliers for None, Soft, Medium and Strong are 0, 1, 2 and 3.

## 7. Verify interaction and motion

Follow prototype triggers to their destination variants. Inspect Smart Animate, native tracks and keyframes using the [handoff workflow](../../public-packages/devtools/mystudio/design-library/design-library.md#handoff-and-comparison). Record which properties change, trigger, delay, duration, easing or spring, stagger, playback limits and loop. Check hover, focus-visible, press, selected, disabled, loading, enter, exit, disclosure, drag and scroll where supported. Preserve intentional motion and report missing states separately.

Trace `data-hover`, `data-pointer`, `data-motion`, `data-reveal`, `data-parallax`, `data-text-effect`, `data-transition-effect` and `data-marquee` to active handlers or CSS. Inspect computed transforms, opacity and layout during playback with `getAnimations()`. Verify reduced motion, disabled transitions, disabled animations and `data-effect-allow-motion="0"` independently, including nested overrides. Content must remain visible and usable. Check keyboard alternatives, touch without hover, dismissal, focus return and pause or stop controls for continuous movement.

## 8. Visual verification and checks

Compare isolated and composed examples with matching content, assets, fonts, state, theme, density and **component** width. Capture before and after screenshots for every changed set or standalone component. Use `get_screenshot` in Figma and rendered Storybook with Playwright for React. Record measured differences alongside the images.

| Axis | Coverage |
| --- | --- |
| Colour and brand | Platform Light and Dark. Check Sand, Violet and Copper where supported, plus any product-specific theme. |
| Responsive layout | Reference dimensions, 1440, 768 and 375px where available, then the narrowest supported container. Try long translated text, empty and overflowing content. |
| Density and geometry | Compact, Comfortable, Spacious. Check type scale, border, radius, hit targets, wrapping, masks and overflow. |
| Depth and material | None, Soft, Medium, Strong shadow strength. Check backdrop blur and opacity separately, including zero and the strongest supported value. |
| Decoration | None, Subtle, Balanced, Expressive intensity. Check contrast and focus with all decoration disabled. |
| Interaction | Keyboard, fine pointer and touch. Full and reduced motion. Check focus order, accessible names, non-colour cues and action feedback. |

For code changes, reproduce a discrepancy with a focused story or failing test first. Reuse accessible primitives, preserve the public API and test the fix again in context. Replace `<folder>` with the actual owning path. Run from the repository root.

```sh
pnpm exec vitest run --project @shared/ui packages/ui/src/<folder>
(cd packages/ui && pnpm exec tsc --noEmit -p .)
pnpm exec biome check packages/ui/src/<folder>
pnpm test:storybook packages/ui/src/<folder>
pnpm check:ui-effects
pnpm verify
pnpm --filter storybook-app build-storybook:ui
```

For the Storybook CLI, run `npx storybook tools test run <story-files>` from `apps/storybook-app`. Include focused states and `AllVariants`. Investigate [effect snapshot flags](../../public-packages/devtools/mystudio/design-library/design-library.md#refresh-the-effects-audit-for-this-page) against the actual owner. For mapping changes follow [Code Connect QA](../../public-packages/ui/docs/storybook.md#code-connect-migration). Record local parsing, variant mappings, remote associations, Storybook links and Dev Mode separately. Never infer publication from a local check.

## 9. Batch report

Rescan the same IDs and layers after any changes. Count each affected property or layer once per finding using the same scope before and after. Use **Not run**, **Blocked** or **N/A** with a reason where a measurement is unavailable. Reserve zero for a verified absence.

| Finding | Before | After | Exceptions, evidence or owner |
| --- | --- | --- | --- |
| Unbound colour, typography, spacing, radius and stroke width, counted separately | TBD | TBD | Add layer and token IDs |
| Raw, missing, duplicate and incorrect elevation, counted separately | TBD | TBD | Identify the surface owner |
| Broken blur, gradient, mask, pattern or composite effects | TBD | TBD | Link the full effect stack |
| Clipped effects, focus, text or content | TBD | TBD | Give the mode and width |
| Unnecessary overrides, scaled or detached instances | TBD | TBD | Link the original master |
| Missing reuse, unsupported bindings or mode differences | TBD | TBD | Name the dependency |
| Interaction, motion or accessibility regressions | TBD | TBD | Include reproduction steps |

Link the task, master and variant IDs, changed node IDs grouped by fix, source paths, public exports, story URLs, before/after captures, measurements and check results. Record preserved exceptions, unresolved dependencies and the next owner. Keep design, React, browser verification and Code Connect statuses independent. Leave blocked work open.

## Execution checklist

- [ ] **P1.1** Confirm scope, permissions, current IDs and ownership.
- [ ] **P1.2** Check the Design Library and public exports for every reusable part. Record decisions and gaps.
- [ ] **P1.3** Capture the inventory, measurements, screenshots and baseline counts.
- [ ] **P2.1** Verify one pilot across bindings, elevation, effects, interactions and modes before expanding.
- [ ] **P2.2** Complete the remaining in-scope families and compositions in dependency order.
- [ ] **P3.1** Repeat the scan and applicable checks. Confirm no unexplained token gaps, broken relationships, clipped effects, duplicated shadows or regressions.
- [ ] **P3.2** Attach evidence, exceptions and remaining work to the owning record. Mark only verified scope complete.
