# Figma UI ready register

The [UI review master plan](../../.agents/plans/2026-12-08-ui-review-master-plan.md) defines design readiness. This register is the intake for the [implementation and Code Connect plan](../../.agents/plans/2026-12-08-ui-implementation-and-code-connect-plan.md). Use one row per canonical master and approved scope. Retain the Figma folder name so design and implementation agents can find the same family.

## Ready handoffs

First handoff on December 8, 2026 covers two Typography roles. Production or publication status requires its own verification.

| Figma folder and master link | Key, approved variants and properties | Prerequisites and acceptance evidence | Review date, revision and folder record | Intake | React export and parity | Code Connect evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 02.04 - UI / Typography · [Typography](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=947-18430) | `c8e530be2159428faa169359883edd222fb6a09c` · body1 and body2 · Text → children · regular, default foreground, intrinsic width | No nested masters. Default foreground/background verified for Light, Dark and Platform Dark. | Dec 8, 2026 · [specimen, measurements and scope](../../.agents/plans/figma-ui-folders/02.04-typography.md#december-8-pilot-handoff) | Ready | Compare existing `Typography` from `@shared/ui/typography` · [story](../../packages/ui/src/display/typography/Typography.stories.tsx) · runtime parity pending | Eligible for the two approved role values · mapping, parse and live status unverified |

## Updating a handoff

- **Review owner.** Add a row as soon as its design and prerequisites pass. Link the exact canonical node and the folder evidence. State which variants, modes, widths and states the decision covers. Record accepted parts and scoped exceptions. For a missing implementation use **Create**. For an existing export use **Compare** and link it.
- **Implementation owner.** Claim an intake marked **Ready**. Update the React column with the public export, Keep / Update / Create decision, verified story or consumer and parity result. Verify implementation prerequisites before integrating a dependent family. Use the same row for the mapping and record local validation, authenticated dry-run and authorized publication with Dev Mode readback separately.
- **Eligibility.** A design-only part, decorative asset or token board can satisfy a dependency through its folder evidence. Record its disposition there. A ready implementation with no standalone mapping target may enter here with **Mapping N/A** and a reason.
- **Changes.** Use **On hold** when a promoted contract or its dependency changes. Link the reopened folder decision and pause intake for the affected scope. Keep prior evidence and reuse the same row when reapproved. Record **Complete** only when the implementation and applicable mapping work are verified to the stated stage.
