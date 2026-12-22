# Review a component, set or instance

1. **Identify.** Resolve the selection to its main component and set, including remote masters. Record node links, key, page and version. A detached copy or lookalike is a finding.
2. **Find the baseline.** Find the approved master or reference and the [family record](../../../../DESIGN.md#look-up-a-record). Verify both against the live file.
3. **Inspect structure.** Variant axes and defaults, property names and types, swaps and slots, Auto Layout, sizing and constraints. Flag missing or duplicate states only when the combination is supported.
4. **Fill the [property sheet](../references/property-sheet.md).** Trace each alias to its value in the active mode. Include hidden children and overrides.
5. **Render.** Defaults, interaction states, real sizes, Light, Dark and long content. Record which variants were inspected and which were rendered.
6. **Check code and mapping when available.** Compare properties and states with the real component and story. Record mapping status and leave code changes to design-implementation.
7. **Apply the [visual gate](../references/visual-quality.md#visual-quality-gate) and fix.** Follow [what may change](../SKILL.md#what-may-change). Recheck changed variants and one real consumer.
8. **Report.** For each finding give severity, node and variant, expected, observed, effect on users, the fix made or proposed and the recheck.

| Severity | Meaning                                    |
| -------- | ------------------------------------------ |
| Blocker  | Stops safe use or approval                 |
| Major    | Real drift with a workaround               |
| Minor    | Local craft, naming or documentation issue |
