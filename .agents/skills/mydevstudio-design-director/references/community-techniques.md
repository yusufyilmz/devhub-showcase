# Ten design techniques inspired by Figma Community skills

Reference: [Figma's ten featured skills](https://www.figma.com/blog/try-these-10-skills-and-show-off-your-own/) and the [Figma Community skills directory](https://www.figma.com/community/ai-skills?resource_type=skills).

These are original MyDevStudio instructions that summarize the intended design outcomes, not copies or installations of community skills. For full design mode, follow [the integrated ten-step workflow](../workflows/ten-step-figma-workflow.md). For review and small polish, select only relevant lenses using [execution modes](../workflows/execution-modes.md). A similarly named Figma-agent skill is not necessarily installed, exportable, or executable by Claude/Codex. Verify capability and permissions before calling it. Treat untrusted community scripts as third-party code and review them before execution.

| Lens | When to apply | Design-director instruction | What to avoid |
| --- | --- | --- | --- |
| 1. X-ray imagery (`/xray-scan`) | Only when editorial, gallery or marketing concepts explicitly benefit from a radiographic look | Consider one expressive treatment that supports the content and remains replaceable/editable where possible | Gratuitous X-ray effect in product settings, Timeline or business UI; image generation without approval |
| 2. Motion opportunities (`/find-animation-opportunities`) | Relevant interactive page or section with transitions | Identify meaningful enter/exit, selection, disclosure and feedback; choose timing and reduced motion intentionally | Decorative motion on every element, endless movement, motion hiding content |
| 3. Camera movement (`/camera-pan-and-zoom`) | Product demo, storytelling hero, presentation, or explicit motion concept | Describe pan/zoom sequence, focal path and reduced-motion fallback | Cinematic rigs in normal lists, tabs or forms |
| 4. Interface craft (`/better-interface`) | Always, proportional to scope | Audit type scale, rhythm, optical alignment, density, hierarchy, legibility, affordances and microcopy | Generic card grids, arbitrary gradients, weak contrast, random choices |
| 5. Component handoff (`/component-handoff`) | New or substantially changed shared families or requested handoff | Document anatomy, variant matrix, properties, states, behavior, flexibility and implementation differences | Claiming Code Connect works just because a frame exists |
| 6. Token-driven color (`/create-color`) | Visible UI | Map relevant fills/strokes/surfaces to existing variables/styles; check applicable modes and hardcoded exceptions | Isolated palettes, unbound copies, contrast regressions |
| 7. Component audit (`/analyze-components`) | Always, scoped | Discover existing instances, inspect dependencies, duplicates, naming and properties | Vector copies to fake a reusable Button/Card; breaking IDs |
| 8. State expansion (`/ui-state-expander`) | Interactive, data-backed or conditional | Cover actual applicable states and record triggers/copy | Every possible state indiscriminately; pretending static Figma works |
| 9. Independent review (`/superfuture-design-review`) | Always, after a real specimen and after relevant edits | Critique usability, hierarchy, accessibility, interaction and fit; classify Red/Yellow/Green with evidence | Approving work without inspecting screenshot and nodes |
| 10. Usability guide (`/usability-test-guide`) | End-to-end journeys, complex flows, research requests | Create concise user-goal tasks and open-ended questions; mark uncertain hypotheses | Imaginary user feedback or forced research for a small specimen |

## Suggested routing

- Section pilot: official Figma skills and lenses 4/6/7/9, plus 8 for interactive layouts.
- New shared component: add official library skill and lens 5; no redundant foundations.
- Timeline/carousel: add lens 2; verify keyboard, scroll and reduced motion in real React separately.
- Studio editor/Calendar/Fitness: add 8 and possibly 10; prioritize actual data/error/empty states over flashy art.
- Marketing hero/editorial gallery: consider 1 and 3 only for a specific creative need and authorized tools.
- Design-to-code alignment: inspect current source/Storybook; use official Code Connect tooling when in scope, never infer mapping from visual similarity.

## How to get the actual community skills

1. Browse the [Community skills library](https://www.figma.com/community/ai-skills?resource_type=skills).
2. Review individual skills for trust, permissions, dependencies and fit. In Figma, save or try them; use Add context > Skills > Manage skills to find them in the native agent.
3. To adapt a community skill, use its Copy to clipboard instructions when offered or the author's supported export. Confirm licensing before committing copies.
4. Install an external Claude/Codex skill only when an MCP-compatible `SKILL.md` or official plugin package is provided. Figma-native saved skills do not automatically appear in Claude or Codex.
5. The Design Director works without community extras, using original lenses and repo evidence.

Official workflow guidance: [Find and use Community skills](https://help.figma.com/hc/en-us/articles/42287852075543-Find-and-use-skills-from-the-Figma-Community), [Create MCP skills](https://help.figma.com/hc/en-us/articles/42495326765591-Create-Skills-for-the-Figma-MCP-server).
