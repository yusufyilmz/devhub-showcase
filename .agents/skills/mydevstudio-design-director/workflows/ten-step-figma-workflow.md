# Ten-step Figma design workflow for Claude and Codex

**Purpose:** Turn the design judgment illustrated by [Figma's ten featured Community skills](https://www.figma.com/blog/try-these-10-skills-and-show-off-your-own/) into a **self-contained, executable MyDevStudio procedure**. No separate Community-skill installation is required. The numbered steps are **original adaptations of the publicly described capabilities**, not copies of the authors' skill instructions. Do not claim to execute the actual Community `/commands` unless those skills are independently installed in the current agent runtime.

**Required for every Figma build/reconciliation:** Start with the source audit, run the numbered steps in order, and mark irrelevant optional steps **N/A with one reason**. The baseline is steps **1, 2 (including its mandatory premium finishing pass), 3, 4 (when stateful), 8, 10 (for shared components)**. Motion is a **mandatory review decision** in Step 5, but implementation is conditional. Steps **6, 7 and 9** are deliberately optional. Never fill gaps by inventing interactions, production features, design tokens, or user-test findings.

## Entry contract — before Step 1

1. Read [SKILL.md](../SKILL.md), [Figma library map](../references/figma-library-map.md), [Figma craftsmanship](../references/figma-craftsmanship.md), and the applicable repo/section instructions.
2. Load official `figma-use` and `figma-generate-design` for visible edits; add `figma-generate-library` for native component creation. These **own API details**. Never assume a Community skill is registered as a tool.
3. Set scope: one **section family or screen**, existing parent frame, current React source, current fixture, layouts/states, ownership and expected output. Use [section reconciliation](section-reconciliation.md) when working on the library rollout.
4. First **read, do not mutate**: inspect Figma's local variables, components, styles, node tree, existing review/master and prior proposals. Preserve node IDs and verified references wherever practical.
5. Create a compact status line for steps 1–10: `PENDING`, `PASS`, `FIX`, `N/A`, or `BLOCKED`. `PASS` requires evidence; `N/A` requires rationale. Do not spend Figma AI/Make/image credits or launch image generation without authorization.

---

## Step 1 — `/analyze-components`: discover, classify, preserve

**Always.** Inspect the selected Figma scope and code references **read-only**. Count component sets, main components, instances, detached assets, nested-instance paths, variables and styles. Flag duplicate masters, orphan-like instances, broken names, unbound variables and confusing variant combinations. Cross-check source imports such as Card, Button, Icon and SectionFrame. Treat similar-looking components as candidates, not proven duplicates.

**Produce:** a **reuse map** (`source component → native master/node ID → nested instance/variant`) and a disposition for each requested family: `Verified / Improve / Partial / Missing / Proposal / Blocked`.

**Guardrail:** The featured Community skill may bulk-fix components. **Do not clone, swap, detach, delete, rename, or rebake existing nodes automatically.** Identify proposed repairs and make only tightly scoped, reversible changes after they are justified by the task. Preserve finished Services and original review frames.

**PASS:** Each created/reused component has a documented owner and Figma identity, with unknown connections explicitly labeled.

## Step 2 — `/better-interface`: art direction and interface craft

Finish one responsive composition before expanding a variant matrix or optimizing component architecture. Use the [visual and handoff benchmarks](premium-finishing-pass.md#reference-roles), then build around the family's content: a comparison needs scan alignment, a testimonial needs readable quotation and attribution, and a form needs a clear primary action. Audit named text styles, mobile secondary text, and repeated surface treatments during this first pass. Recheck the rendered composition after integrating or swapping components.

**Always.** Analyze the user goal and information hierarchy before drawing. Examine type hierarchy, line lengths and wraps, visual rhythm, balance, density, alignment, accessible affordances, microcopy, whitespace and content realism. Compare the current visual against the verified MyDevStudio aesthetic, not against an imported stylistic recipe.

**Design decision:** For a _new_ family, describe two meaningfully different compositions in words, then select one. **If the user already prefers an existing Sonnet or prior Figma composition, do not restart concept exploration:** treat it as the locked creative foundation. Preserve its distinctive structure and mobile intent. Note the approved baseline ID and any exceptions that need a separate proposal.

**Mandatory Step 2B — [premium finishing pass](premium-finishing-pass.md):** Before expanding renderer modes or prioritizing component architecture, inspect and refine the selected specimen's **background/surface, theme-aware gradient or glow, border/radius/shadow and elevation, typography hierarchy, hover/focus/selected treatments, and purposeful motion specification**. All categories must be considered; individual effects may be intentionally omitted. Use existing semantic variables/effect styles and avoid blanket decoration. The screen must feel finished, not like a wireframe with perfect variant metadata.

**Produce:** approved composition lock (or selected new concept), one native **1440 px** polished specimen, baseline and after screenshots at matching content/theme/viewport, and a style delta list. Verify at ordinary visual size; fix awkward wraps, empty composition, visually misplaced rail/markers and poor hierarchy.

**PASS:** Hierarchy and visual craft are at least as strong as the previous reviewed design. A structurally correct but aesthetically weaker specimen stays `FIX`, not `PASS`.

## Step 3 — `/create-color`: color-to-token mapping

**Always for visible UI.** Inspect every in-scope component's relevant fill, stroke, effect/shadow, overlay and gradient stop, including state variants. Map the **role** to the **existing Figma semantic variable/style** and matching code token from `DESIGN.md` and the live Figma collections. Record primitive-vs-semantic alias relationships if they already exist; do not build a parallel color system.

**Inspect:** Light, Dark and the required alternate theme/palette. For gradients, record each stop and corresponding variable. Identify legitimate intentionally fixed values (media/artwork) separately from UI surfaces. Check readable text and important controls against WCAG AA targets (4.5:1 normal text, 3:1 large text/UI where applicable).

**Produce:** `node/property → variable/style → mode(s) → binding result`, plus explicit hard-coded exceptions and contrast issues.

**PASS:** In-scope UI roles use compatible existing variables/styles and inspected modes do not lose contrast. If a necessary token is absent, create only the smallest scoped addition after checking the library's conventions.

## Step 4 — `/ui-state-expander`: design the real state space

**For interactive, data-backed or conditional UI.** Enumerate only **source-supported or specifically proposed** states. Common candidates: default, hover, pressed, focus, selected, expanded/collapsed, disabled, loading, empty, partial data, error, success, and missing media. A static section without those conditions can be `N/A`.

**For each included state**, write: `trigger | visible copy/content | reusable component/variant | transition/feedback | React behavior source | shipped or proposal`. Use truthful copy and source fixtures. Ensure empty/error states help the person recover; don't invent functionality or data contracts. Show meaningful states as **component variants/instances**, not detached copies.

**Produce:** compact state matrix and native state specimens for states in scope.

**PASS:** Expected user conditions are represented with meaningful content; no proposal is confused with already shipped React behavior.

## Step 5 — `/find-animation-opportunities`: motion with purpose

**Always decide; animate only where meaningful.** Inspect the selected frame with the target persona and actions in mind. List movement that should **explain a state transition, guide attention, or confirm an action**, and list elements that **should remain still**. Rank candidates by usability gain and distraction risk. Check Figma Motion and actual React behavior separately.

**For each recommended motion**, specify target, trigger, start/end states, suggested duration/easing, interruption rules and reduced-motion behavior. Existing React timing wins over an invented timing. If a value is a new recommendation, label it a proposal. Do not animate every card by default.

**Produce:** a small motion spec with `Keep / Add / Remove / No motion`; implement a prototype only if in scope and tools support it.

**PASS:** A motion/no-motion decision is recorded; any implemented prototype is verified and source parity labeled. **Never claim a Figma static specimen proves a running animation.**

## Step 6 — `/xray-scan`: expressive imagery (optional)

**Only for an explicitly relevant gallery, hero, editorial composition or art-direction request.** Decide whether a radiographic/collage treatment strengthens the story and is consistent with the site's theme. Explore both light-on-dark and dark-on-light _conceptually_; preserve source images and the ordinary accessible presentation as the baseline.

**Produce if approved:** an isolated creative proposal with a media fallback, alt text intent, licensing/provenance notes and expected export/editability limits. Do **not** call image-generation tools without permission or assume rendered images are editable vectors.

**Usually N/A** for Services, Timeline, forms, data tables, builders or standard components. Do not force this visual treatment into the library.

## Step 7 — `/camera-pan-and-zoom`: cinematic narrative (optional)

**Only for a requested product tour, presentation, marketing motion prototype or storytelling demo.** Define the sequence with frame bounds, focal target, camera path, approximate scale, timing, entry/exit and a reduced-motion static alternative. Prefer a **separate camera wrapper or demo frame**, preserving the original native design and masters.

**Produce if approved:** storyboard and independently named animation/demo frame, with clear distinction between Figma prototype and any shipped React motion.

**Usually N/A** for standard content sections and interactive product controls. Do not add a camera rig just because this step exists.

## Step 8 — `/superfuture-design-review`: skeptical design critique

**Always, after a real rendered specimen exists.** First compare the finished draft against its approved baseline at **matching widths, themes and content** using [the non-regression procedure](premium-finishing-pass.md#phase-5--non-regression-visual-comparison-pass-required); then evaluate **Creative/UX** and **Native Figma craft** independently using [the review rubric](../references/design-review-rubric.md). Inspect screenshot(s) **and** node/component structure. Review usability, hierarchy, accessibility, interaction, content fit, responsive behavior, editability and design-system compliance.

Classify findings **Red** (blocking), **Yellow** (worth improving), **Green** (evidenced strength), or **Not verified**. Each Red/Yellow item must name a **specific node/frame, observable defect, impact and proposed fix**. Fix in-scope Reds and highest-impact Yellows, then re-inspect the affected frame. Avoid unlimited polishing loops.

**Produce:** a before/after comparison, separate premium-finish verdict, and short before/fix/after review notes with evidence. A beautiful screenshot does not establish true instance or variable binding; a successful API call does not establish visual quality.

**PASS:** No unresolved in-scope Reds; all Green claims supported by actual evidence.

## Step 9 — `/usability-test-guide`: research without fictional findings (conditional)

**For multi-step workflows**, e.g. PageForge publishing, editor layout selection, a Calendar task flow or cross-page navigation. State the target participant persona, what decision needs validation, and 2–5 **goal-based tasks**. Write neutral moderator questions that ask the participant to describe what they expected and what they noticed, without leading them. Add follow-up probes to the relevant design frames if requested.

**Produce:** a brief discussion guide with task success signals, suspected friction areas, accessibility considerations and observation notes placeholders. Do not claim any participant has been tested. For a simple standalone Services/Timeline section, mark **N/A**.

**PASS or N/A:** A testable plan exists for complex flows, or the scope does not warrant user research.

## Step 10 — `/component-handoff`: document exactly what exists

**Required for shared component/section families; optional for a one-off concept.** Create an **editable** documentation/review frame beside (not on top of) the component master. Include: component name, purpose, source mapping, a live instance preview, supported variant/state grid, anatomy and nested dependencies, text/boolean/instance-swap properties, bound semantic variables, responsive/theme/locale coverage, interaction expectations, accessibility and do/don't guidance.

Use the same real fixture across layout variants. Add current Storybook and React paths when available. Label source parity `Verified / Drift / Proposal / Not tested`; label Code Connect `Verified / Pending / Out of scope`. Include exact native master/review node IDs and links **only after checking**.

**Produce:** handoff frame and a concise evidence report (`created / reused / modified / preserved / missing`, review statuses, unresolved differences, any credit usage). Mark the requested family complete only after both design and construction gates pass.

---

## Default execution profiles

| Work request | Run | Explicitly consider but usually skip |
| --- | --- | --- |
| Existing section reconciliation | Entry, 1, 2, 3, 4 as needed, 5 for interactive, 8, 10 | 6, 7, 9 |
| New shared UI component | Entry, 1, 2, 3, 4, 8, 10; official library skill | 5–7, 9 |
| Hero / product marketing | Entry, 1–5, 8, 10 when reusable | 6–7 only for authorized creative/motion briefs; 9 for user flow |
| PageForge editor / multi-step workflow | Entry, 1–5, 8–10 | 6–7 unless an explicit story/demo |
| Read-only design review | Entry and 1, 2, 3, 4 as applicable, 8 | Mutation and creation steps; report findings only |

## Short evidence report template

```text
Scope: [section/screen; current React path + story/fixture]
Disposition: [Verified | Improve | Partial | Missing | Proposal | Blocked]
Figma: [actual master/review node links or not available]
Reused: [components, variables, styles and IDs]
Changed: [node IDs and specific improvements]
Ten-step status: [1 PASS, 2 PASS, 3 FIX, 4 N/A ... 10 PASS; reasons for N/A]
Creative gate: [Red / Yellow / Green with evidence]
Structural gate: [Red / Yellow / Green with evidence]
Coverage: [layouts, viewport widths, themes, locales, states]
Code parity and Code Connect: [verified evidence or pending]
Credits: [none / specified action]
Next: [one lowest-risk next incomplete family]
```

## Attribution, licensing and authenticity

This workflow **does not reproduce the original ten Community skill files**. It operationalizes their publicly described purpose with original, project-specific instructions based on Figma's article. Community skill names are provided as **inspiration and routing labels**, not as executable slash commands. If an author releases the complete instructions under an appropriate license, review the exact version, retain attribution and license, and import selectively into a separate file after resolving conflicts with this repo's design tokens and source behavior. Do not silently duplicate third-party copyrighted instruction files.
