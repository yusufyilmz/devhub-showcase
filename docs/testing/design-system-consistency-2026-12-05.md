# Design system consistency evidence · 5 December 2026

Focused reconciliation using the existing [library reconciliation plan](../../.agents/plans/2026-12-05-figma-library-reconciliation.md), [token audit](../../.agents/plans/2026-12-05-figma-token-audit.md), and [Opus review](../../.agents/plans/2026-12-05-figma-opus-review-plan.md). Approved compositions, component IDs, collection names and existing modes were preserved.

This review record supplements those checklists. Direct writes beneath `.agents` are blocked by this session's filesystem permissions, so their historical unchecked items were not edited. The user will push the code directly; no agent commit, push or PR was created. Creating a local branch was blocked by read-only `.git`; the app's managed-worktree endpoint also failed. The user subsequently committed the main implementation as `d088995b` during this session; the final documentation and Code Connect additions remain local.

## Focused acceptance checklist

- [x] StudioButton set `118:1103`: all 30 original variants retained; 30 labels now use Geist, linked `Code/Button/Medium` or `Code/Button/SemiBold`, `font/sans` and `text/sm`. All file instances scanned: zero non-Geist consumers. Existing fills, icons, label properties and variant weights retained.
- [x] Matched Hero split/cover, canonical Project card and overview actions screenshots compared. Buttons shrink slightly with Geist; no visible clipping in the inspected specimens.
- [x] React `SectionHeading` has independent semantic `level` and visual `variant`: standard caps at 42px, display-sm at 52px, display at 60px and display-lg at 64px. Ancestor section rules no longer override an explicit heading variant. Approved existing editorial 52–64px headings were not resized. Intermediate approved sizes remain art direction, not extra shipped variants.
- [x] Figma heading set `117:332` updated in place: standard component IDs `117:317`, `117:322`, `117:327` preserved; nine display variants added. Existing wrapper/family expanded to avoid clipping. Linked Geist styles used. The four variants are desktop specimens; React supplies responsive clamps.
- [x] Missing type variables added to the existing Type collection; 337 eligible independent text layers bound across Sections (325) and MyDevStudio UI (12). Existing instances inherit their masters. Mixed/rich text, archive pages, and already bound sizes were excluded. Each candidate's resolved size matched before binding.
- [x] Full radius mapped to the existing code value 9999px in every Radius mode. 474 eligible section pill nodes bound; 999→9999 has the same rendered capsule geometry for these bounded shapes. Asymmetric artwork and non-pill radii were preserved.
- [x] Fixed 40px spacing mapped to the existing Tailwind ten-unit step. 152 containers bound across Sections (147) and shared UI (5). `spacing/xl` remains density-aware 24/32/40px. No density mode was changed to force a numeric match.
- [x] Projects `344:15670` and set `344:16607` audited across all 11 file pages. The set still has 15 live instances in the old review's 1440/768/375 boards. Its 20 variants also contain 20 nested instances referencing existing icon master `4:4871`; those outgoing dependencies are retained. Both retained in their original family; no archive/delete/swap. Canonical card `318:8692` retained. External-file dependencies are not verified; local references already prevent confirming unused status.
- [x] Dedicated [manual guide](manual-testing.md#design-system-consistency) and [manual testing index](manual-testing.md#index) updated.
- [ ] Runtime Storybook screenshots and real browser interactions: blocked by local port restrictions; localhost:3001 also returned connection refused. Not a visual parity sign-off for every consuming screen.
- [ ] Existing `.agents` checklist writeback: blocked by filesystem permissions; use this evidence record to update the historical findings.

Native read-back data and mutated IDs: [Figma ledger](evidence/2026-12-05-design-system/figma-ledger.json).

## Token mapping

| Figma variable | ID | Base / alternate values | Code |
| --- | --- | --- | --- |
| `text/body` | `VariableID:413:324` | Base 15; Small 13.125; Large 16.875 | `--text-body`, `text-body` |
| `text/item` | `VariableID:413:325` | Base 19; Small 16.625; Large 21.375 | `--text-item`, `text-item` |
| `radius/full` | `VariableID:413:326` | 9999 in Base/Square/Small/Rounded/Pill | existing `--radius-full` |
| `spacing/10` | `VariableID:413:327` | 40 in Comfortable/Compact/Spacious | `--spacing-10 = 10 × --spacing` |

Text scale preserves the existing 0.875/1/1.125 modes. New variables have FONT_SIZE, CORNER_RADIUS or GAP/WIDTH_HEIGHT scopes and WEB `var(...)` syntax. No collection was duplicated. The linked [type specimen](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=416-325) sits on the existing Typography page. Existing Item style gained its `text/item` size binding; new `Code/Text/body` uses `text/body`.

## Screenshot review

| Composition | Before | After | Verdict |
| --- | --- | --- | --- |
| Hero split, Light 1440 · `357:13463` | [Before](evidence/2026-12-05-design-system/hero-split-before.png) | [After](evidence/2026-12-05-design-system/hero-split-after.png) | Composition and wrapping preserved; Geist action fits |
| Hero cover, Light 1440 · `357:13487` | [Before](evidence/2026-12-05-design-system/hero-cover-before.png) | [After](evidence/2026-12-05-design-system/hero-cover-after.png) | Artwork, scrim and hierarchy preserved; action fits |
| Canonical Project card · `318:8568` | [Before](evidence/2026-12-05-design-system/project-card-before.png) | [After](evidence/2026-12-05-design-system/project-card-after.png) | Action width changes without clipping |
| Overview actions · `331:13530` | [Before](evidence/2026-12-05-design-system/actions-before.png) | [After](evidence/2026-12-05-design-system/actions-after.png) | All three labels remain visible |
| Heading master | [Original set](evidence/2026-12-05-design-system/heading-master-before.png) | [Expanded wrapper](evidence/2026-12-05-design-system/heading-master-after.png) | 3 levels × 4 visual variants; wrapper fully visible |
| Hero Dark 1440 · `357:13422` | No matched capture | [After](evidence/2026-12-05-design-system/hero-dark-after.png) | Post-change theme inspection only |
| Hero Copper Turkish 375 · `357:13449` | No matched capture | [After](evidence/2026-12-05-design-system/hero-copper-mobile-after.png) | Post-change mobile/theme inspection only; copy fits |
| Type roles · `416:325` | New specimen | [After](evidence/2026-12-05-design-system/type-specimen-after.png) | Editable linked text roles |

The matched button consumers use Light. Existing Dark/Copper Hero specimens do not contain StudioButton actions, so their screenshots verify theme/copy preservation only. Native audits separately establish font propagation to all button instances. Figma screenshots do not prove React interactions, dynamic theme switching, or live-site parity.

## Ten-step design-director record

| Step | Status | Evidence / decision |
| --- | --- | --- |
| 1 Component audit | PASS | Real masters, variables, styles, all-page dependencies and current source inspected |
| 2 Interface craft and finishing | PASS within scope | Approved layouts locked; existing gradients, artwork, shadows and border treatments retained. Only justified typography/binding changes; wrapper clipping corrected |
| 3 Token mapping | PASS | Existing collections reused; role values/scopes/syntax read back; no new colors or palettes |
| 4 State coverage | PASS within scope | All 30 existing button variants retained; no invented interaction states |
| 5 Motion decision | PASS | No new motion; presentation-only reconciliation retains existing runtime/reduced-motion behavior |
| 6 X-ray imagery | N/A | No imagery redesign requested |
| 7 Camera movement | N/A | No tour or animation deliverable |
| 8 Critique | PARTIAL | Matched Figma screenshots and structural checks pass; runtime Storybook/browser screenshots blocked |
| 9 Usability research | N/A | No new multi-step flow |
| 10 Handoff | PASS within scope | Source mappings, Figma IDs, manual guide and exact limitations recorded. Local SectionHeading and nested SectionFrame Code Connect examples retain the selected visual variant; remote Code Connect publication not verified |

## Automated verification

| Command / check | Actual result |
| --- | --- |
| Focused Vitest: heading, section-frame, StudioButton | 3 files, 13 tests passed; new heading assertions first failed, then passed |
| `pnpm test` | Passed; 15 Turbo tasks successful; existing no-output warnings |
| `pnpm typecheck` | Passed; root TypeScript and 16 Turbo tasks successful |
| `pnpm check` | Final rerun stops on two existing Markdown formatting errors in read-only `.agents/plans/2026-12-05-figma-effects-foundations-followups.md` and `.agents/plans/2026-12-05-figma-token-audit.md`. All new formatting errors fixed. Remaining downstream gates were not reached |
| `pnpm build:studio` | Incomplete: stopped after 7m16s with Next.js still at compile and no diagnostic error. 11 dependency tasks succeeded; the app build did not finish |
| Storybook `tools test run` for heading stories | Blocked: failed to start test runner process |
| Storybook server | Blocked: NoFreePortError; local network listening unavailable |
| Targeted Biome check | Passed; 14 changed source/doc files |
| `pnpm check:links --no-external` | Passed; no broken Markdown links |
| `pnpm check:docs` | Blocked by the same two read-only plan formatting errors |
| Direct `markdownlint-cli2` | Reported zero issues; no runtime claim |
| `git diff --check` | Passed |

No production data, migrations, profile publication, theme collections, global Header/Footer or Studio Chat designs were changed. No Figma AI/image credits were used. This is a focused consistency result, not a claim that the full reconciliation roadmap is complete.
