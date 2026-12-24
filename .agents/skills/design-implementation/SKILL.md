---
name: design-implementation
description: Use to bring Figma designs into the repository - build or update a component, section or page from a Figma link, compare code with its design, sync a published Figma release, keep tokens, shadows, borders and effects, and add or check Code Connect. To review, fix or create designs inside Figma, use design-review.
---

# Design implementation

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Work in the repository and read from Figma. Never edit Figma from this skill; hand that to [design-review](../design-review/SKILL.md). Approved masters govern appearance. React governs behavior.

## Choose the task

| Request | Workflow |
| --- | --- |
| Build or update from a Figma link | [Build from Figma](workflows/build-from-figma.md) |
| Does the code match the design, or sync a release | [Compare and sync](workflows/compare-and-sync.md) |
| Connect a component to Figma | [Code Connect](workflows/code-connect.md) |

A build ends with Code Connect.

## What may change

A request to build, sync or fix is permission to change the repository code it covers, including its stories and tests. A request to review the code against a design also fixes it, unless the request says "review only".

Ask before these, and carry on with the other work while waiting:

- Publishing a Code Connect mapping or a package.
- Changing a shared token or a component used outside the target.
- Deleting an export or removing behavior the code has and the design does not.

Commits, pushes and tracker updates follow the repository rules in `AGENTS.md`.

## Always

- Check the foundations first: the theme and mode on the Figma frame, and the font families in use. Compare them with what the running app sets and loads. A wrong theme or a missing font changes every screen.
- Fill the [property sheet](../design-review/references/property-sheet.md). Missing shadows, borders and effects come from building from a picture.
- Reuse before building. Look up components with `component-docs`, if installed, and follow the `repo-ui` skill.
- Never hard code a value to hide a missing token. Report it.
- The work is not done while a sheet row is unexplained or unchecked, or before the [rendered review](../repo-ui/references/rendered-review.md) has a decision.

## Report

Say what was built or changed, which rows differ or were not checked, missing tokens, the rendered review decision, weak points in the design itself, test results and the Code Connect status. Keep design approval, browser behavior and mapping as separate claims.
