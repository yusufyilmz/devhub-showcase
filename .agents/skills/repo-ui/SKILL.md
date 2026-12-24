---
name: repo-ui
description: "Use when changing a shared UI library itself, such as a control, token, theme or section that every app gets, building app layouts and editors, or reviewing an interface in the browser or Storybook. To use an existing @mystudio/ui component or fix styles or a theme in one app use using-mystudio-ui. For page structure use developing-page."
---

# UI work

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Find the closest composition with `pnpm --silent exec devtools lookup Button --limit 1 --max-tokens 1000`. Replace `Button` with the target export. Confirm props and imports in the package manifest and source.

## Build or change UI

Before visual edits, check the approved design and affected states in [DESIGN.md](../../../DESIGN.md) and complete the Storybook prerequisites in `AGENTS.md`. For design work inside Figma, start with the `design-review` skill. To build from Figma, use `design-implementation`. For a design and code comparison, check the requested edit scope before changing a component.

- Keep portable components in the shared UI package. The app supplies data, navigation, routes and callbacks. Preserve props, variants and type exports.
- Keep contracts, variants and CSS beside the component, following the pattern of its folder. Centralize tokens and resets. Update `DESIGN.md` for changed sizes, variants or paths.
- For new public subpaths, update the barrel, then run the export and catalog generators and their checks.

Run lint, typecheck and affected tests for the owner, following the verification gates in `AGENTS.md`. For visual changes, exercise the affected stories and [review the rendered result](#review-in-the-browser) in light, dark and an alternate theme.

## Review in the browser

Run the [rendered review](references/rendered-review.md). Use `design-review` only for work inside Figma. Approved Figma masters govern appearance and React governs behavior. Compare the colocated story with the app at desktop and narrow widths. For global styles or providers, check every app surface they reach.

Check keyboard access, visible focus, accessible names and reduced motion. For media, verify the plain fallback, readable text, pause controls and validated embed URLs.
