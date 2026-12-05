# Ten design techniques inspired by Figma Community skills

Reference: [Figma's ten featured skills](https://www.figma.com/blog/try-these-10-skills-and-show-off-your-own/) and the [Figma Community skills directory](https://www.figma.com/community/ai-skills?resource_type=skills).

These are original MyDevStudio instructions that **summarize the intended design outcomes**, not copies or installations of community skills. To **execute** those design objectives in Claude/Codex, follow the [integrated ten-step workflow](../workflows/ten-step-figma-workflow.md) (which has concrete actions, evidence and completion criteria). A similarly named Figma-agent skill is not necessarily installed, exportable, or executable by Claude/Codex. Verify capability and permissions before calling it. Treat untrusted community scripts as third-party code and review them before execution.

| Lens | When to apply | Design-director instruction | What to avoid |
| --- | --- | --- | --- |
| **1. X-ray imagery** (`/xray-scan`) | Only when editorial, gallery or marketing concepts explicitly benefit from a radiographic look | Consider one expressive treatment that supports the content and remains replaceable/editable where possible | No gratuitous X-ray effect in product settings, Timeline or business UI; no image-generation calls without approval |
| **2. Motion opportunities** (`/find-animation-opportunities`) | Any interactive page or section with transitions | Identify meaningful enter/exit, selection, disclosure and feedback moments; choose easing, duration and reduced-motion behavior intentionally | Decorative motion on every element, endless movement, motion that hides content |
| **3. Camera movement** (`/camera-pan-and-zoom`) | Product demo, storytelling hero, presentation, or explicit motion concept | Describe pan/zoom sequence, focal path and reduced-motion fallback before asking for animation | Do not insert cinematic rigs into normal lists, tabs or forms |
| **4. Interface craft** (`/better-interface`) | **Always** | Audit type scale, spacing rhythm, optical alignment, density, information hierarchy, legibility, interactive affordances and microcopy | Generic card grids, arbitrary gradients, weak contrast, random font/spacing choices |
| **5. Component handoff** (`/component-handoff`) | Component families, design-system assets, or requested developer handoff | Document anatomy, variant matrix, properties, states, behaviors, content flexibility, do/don't guidance, known implementation differences | Claiming Code Connect works just because a component frame exists |
| **6. Token-driven color** (`/create-color`) | **Always** | Map fills, strokes and surfaces to existing semantic variables or styles, check light/dark/alternate modes and call out hardcoded exceptions | New isolated color palettes, unbound copies of the same role, contrast regressions |
| **7. Component audit** (`/analyze-components`) | **Always** | Find existing library instances before building; inspect detached/nested instances, duplicate masters, naming and variant properties | Copying vectors to fake a reusable Button/Card; breaking master identities |
| **8. State expansion** (`/ui-state-expander`) | Anything interactive, data-backed or conditional | Cover normal, hover/focus/selected, disabled, loading, empty, partial, error, success as applicable; record triggers and copy | Creating every possible state when inapplicable; pretending static Figma prototypes are working interactions |
| **9. Independent review** (`/superfuture-design-review`) | **Always**, after first composition and after targeted fixes | Critique usability, visual hierarchy, accessibility, interaction and product fit; classify **red** blockers, **yellow** improvements and **green** strengths; fix high-impact issues | Approving your own output without inspecting a screenshot/frame and actual nodes |
| **10. Usability guide** (`/usability-test-guide`) | End-to-end user journeys, complex builder/editor flows, research requests | Create concise user-goal scenarios and open-ended questions; mark uncertain hypotheses for real testing | Treating imagined user feedback as findings or forcing research scripts onto a simple visual specimen |

## Recommended routing for MyDevStudio

- **Every section pilot:** Official `figma-use` + `figma-generate-design`; lenses 4/6/7/9, plus 8 for interactive layouts.
- **Building a new shared component:** Add official `figma-generate-library` and lens 5; do not generate redundant foundations.
- **Timeline / Carousel:** Add lens 2; verify keyboard, scroll and reduced motion in the real React renderer separately.
- **Studio editor / Calendar / Fitness page:** Add 8 and possibly 10; prioritize real data/error/empty states over flashy art.
- **Marketing hero / editorial gallery:** Consider 1 and 3 only when there is a specific creative need and approved tools.
- **Design-to-code alignment:** Inspect current source/Storybook and use official Code Connect tooling when explicitly in scope; never infer that mapping from visual similarity.

## How to get the actual community skills

1. Browse the [Community skills library](https://www.figma.com/community/ai-skills?resource_type=skills).
2. Review individual skills for trust, permissions, dependencies and fit. In Figma, save or try them; use **Add context → Skills → Manage skills** to find them in the native agent.
3. To adapt a community skill, use its **Copy to clipboard** instructions when offered, or the skill author's supported export. Confirm licensing before committing copies to this repository.
4. For external Claude/Codex agents, install the skill only when an MCP-compatible `SKILL.md` or official plugin package is provided. **Figma-native saved skills do not automatically appear in Claude or Codex.**
5. This design director works even when no community extras are installed: it directs behavior using the ten review lenses and repo evidence.

Official workflow guidance: [Find and use Community skills](https://help.figma.com/hc/en-us/articles/42287852075543-Find-and-use-skills-from-the-Figma-Community), [Create MCP skills](https://help.figma.com/hc/en-us/articles/42495326765591-Create-Skills-for-the-Figma-MCP-server).
