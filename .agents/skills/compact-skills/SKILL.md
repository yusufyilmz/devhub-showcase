---
name: compact-skills
description: "Reduce skill entry-point tokens while preserving triggers,
  constraints, commands and behavior."
---

# Compact a project skill

1. Measure the current entry file before editing. For token comparisons use the same encoding before and after (the lookup CLI uses `cl100k_base`); label byte counts from `wc -c` as bytes.
2. Review one skill at a time. Capture triggers, required steps, constraints, verification and linked resources. Confirm commands, paths and exports against the checkout.
3. Keep the common workflow in `SKILL.md`. Link an existing owner for repeated instructions; move specialized examples only when a clear trigger tells the reader to open them. Preserve invocation metadata and check incoming links before removing a reference.
4. Compare the edited workflow against the original requirements and a representative task, including any references required for that task. Run `pnpm check:skills`. Report before/after sizes and what was consolidated.
