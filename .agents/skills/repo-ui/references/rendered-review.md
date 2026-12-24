# Review the rendered screen

Use this for a page, section or component running in the app or Storybook. It checks how the result looks and works for a person. Token values belong to the [property sheet](../../design-review/references/property-sheet.md), and work inside Figma belongs to [design-review](../../design-review/SKILL.md).

Scale it to the change. A new page needs every row. A small control needs rows 5 to 9. Mark a row **N/A** with a reason instead of skipping it.

| # | Check | Passes when |
| --- | --- | --- |
| 1 | **Job** | You can say who reads this, what they decide first and what they need to see |
| 2 | **First look** | At actual size one thing leads and the main action is clear. It still works with effects off |
| 3 | **Composition** | Spacing, alignment and density are balanced. No filler cards or repeated blocks of equal weight |
| 4 | **Journey** | The next step, back, retry and interruption work. Entered values and selection survive |
| 5 | **Content** | Real content, the longest English and Turkish text, empty values and a missing image all fit |
| 6 | **States** | Hover, focus, pressed, selected, disabled, loading, empty, error and no permission look right where they really apply |
| 7 | **Finish** | One shadow level per surface, readable borders, no effect that hides content |
| 8 | **Small screens** | The narrow layout is composed on purpose. No sideways scrolling and touch targets are easy to hit |
| 9 | **Access** | Keyboard order, visible focus and its return, accessible names, contrast and reduced motion hold |
| 10 | **Before and after** | At the same content, theme, state and width it looks as good as before or better |

Use the widths, themes and contrast rules in the [visual acceptance checklist](../../../../DESIGN.md#visual-acceptance-checklist). For rows 2 and 3, compare with one [approved example](../../design-review/workflows/page-art-direction.md#choose-a-reference) that solves a similar problem.

## When a check fails

- Fix what is inside the request, then check that row again.
- If the code matches an approved design and the design itself is weak, keep the design and report the problem. Do not redesign it in code.
- If the fix changes a shared component or token used elsewhere, ask first.
- A version that is better built but looks worse is not done. Name what was lost.

## Decide

Finish with **Keep** and a visible reason, **Improve** with what remains, or **Blocked** with the missing proof. Mark checks you could not run **Not verified**. Reading the code is not a rendered check.
