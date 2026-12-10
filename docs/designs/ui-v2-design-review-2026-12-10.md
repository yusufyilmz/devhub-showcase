# Design review: `@shared/ui-v2` (2026-12-10)

- **Maturity level:** L1 (`DESIGN.md` exists, no `.ds-context.md`)
- **Passes run:** visual quality, UX, accessibility (WCAG AA), motion
- **Scope:** 671 stories, 206 components, Platform brand, light and dark, built Storybook. Phone width (375px) and keyboard focus checked in light only.
- **Method:** axe-core 4.14.1, scripted focus, target size and overflow checks, a source scan, and a look at one screenshot per component (first story).
- **Not checked:** other brands, screen readers, full keyboard flows, Figma parity.
- **Findings:** 12 (P0: 1, P1: 2, P2: 5, P3: 4)

## What's working

- No hard-coded hex or RGB colours in component source; colour comes from theme tokens.
- All 671 stories render with no page errors.
- Reduced motion is handled centrally: `motion.css` sets `--motion-scale` and `--motion-decor` to 0.
- No images without `alt` and no raw `z-[n]` values.
- Dialog, sheet, drawer and menu surfaces share one visual language.

## P0: blockers

| # | Category | Location | Issue | Effort | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | Contrast (1.4.3) | Several, below | Text under 4.5:1 | M | Adjust the token or stop fading text |

- `Displays/Code` info variant: white on `#5a93fc`, 2.99:1, both modes.
- `Planning/SchedulingAgendaEntry` time on a faded entry: 2.44 light, 3.59 dark.
- `Planning/BoardCard` faded variants: 2.53 to 4.13.
- `Planning/TrainingWeekDay` selected day label: 4.12.
- `Navigation/ProfileMenu` handle: 4.23 light, 4.47 dark.
- `Feedback/Tag` and `Cards/CardContent` solid treatment: 4.45.

Disabled `FileUpload` and `Label` also measure low, but WCAG exempts disabled controls.

## P1: major

| # | Category | Location | Issue | Effort | Fix |
| --- | --- | --- | --- | --- | --- |
| 2 | Layout (1.4.10) | `Planning/AvailabilitySchedule` | At 375px the time fields and "Add hours" overlap and the end time is cut off | M | Wrap the row by container width |
| 3 | Target size (2.5.8) | Carousel dots, in `Carousel`, `ContentCarousel`, `Gallery`, `ItemCollections`, `CardProject` | Dots are 8px high | S | Keep the dot, enlarge the button to 24px |

## P2: minor

| # | Category | Location | Issue | Effort | Fix |
| --- | --- | --- | --- | --- | --- |
| 4 | Wording (H2) | `SchedulingDayCell` | Screen readers hear "1 events" | S | Use the singular for one |
| 5 | Label in name (2.5.3) | `Calendar`, `EventCalendar`, day cell, `TrainingWeekSelector` | Spoken name differs from visible text | S | Start the label with the visible text |
| 6 | Keyboard (2.1.1) | `CodeBlock` long lines, `Resizable` pane | Scroll area cannot be focused | S | Add `tabIndex={0}` and a name |
| 7 | ARIA | `Overlays/Command` empty state | List has no option children | S | Move the empty message outside the list |
| 8 | Motion performance | `Progress`, `CarouselProgress`, `FolderStack`, `SegmentedControl` | Animates layout properties | M | Use `transform` where practical |

## P3: cosmetic

| # | Category | Location | Issue | Effort | Fix |
| --- | --- | --- | --- | --- | --- |
| 9 | Consistency (H4) | `Eyebrow` vs headings | Default eyebrow is accent colour; inside headings it is muted | S | Pick one default |
| 10 | Legibility | `ChatStarters` label | 10px mono text | S | Use 11 to 12px |
| 11 | Motion | Looping effects in `motion.css` | No in-page pause for decorative loops | S | Offer a pause where loops run over 5s |
| 12 | Layout | `EditorToolbar` forced wide size | Page name stacks one letter per line on a phone | S | Give the name a minimum width |

Small controls (16px checkboxes, 20px switches and text links) are below the 44px comfort size but were not flagged by axe at the AA 24px rule.

## Checked and dismissed

- Toast and Feedback overflow comes from a fixed 360px story wrapper.
- `aria-hidden-focus` on the story root while a Radix menu or select is open.
- "No focus ring" hits on iframes and open menu containers. `InputOTP` was flagged too and is **not confirmed** either way.
- Theme Scope contrast is a Storybook demo.

## Summary

The library is consistent and token-driven. Fix text contrast first, then the availability schedule on phones and the carousel dots.
