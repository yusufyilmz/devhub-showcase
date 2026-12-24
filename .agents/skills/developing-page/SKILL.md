---
name: developing-page
description: "Use when adding a page or route screen, restructuring one, setting a page width, heading or background, or replacing hand-written main and header markup, in Studio, product pages, public sites or another app that uses @mystudio/ui."
---

# Develop a page

Every page uses the shared page components. Only a layout, a renderer or a full-screen tool writes its own `<main>`.

## Name the job

Before choosing a layout, write one sentence: who reads this page, what they decide first and what they need to see. That decides what leads and which action is primary.

## Choose the workflow

1. If this skill's folder has `references/host.md`, read it for this repository's page types, layouts and the workflow for each.
2. Without that file, or if no page type there matches, use the [generic page](workflows/generic-page.md) workflow. It works in any app that installs `@mystudio/ui`.

Find a page component's import and story in the catalog of the `using-mystudio-ui` skill, or in the installed package's types. Take spacing, backgrounds and heading styles from the [design guide](../../../DESIGN.md).

## Who renders what

| Part | Component | Used in |
| --- | --- | --- |
| `html`, `body`, theme script, providers | `PageShell` | The root layout, once |
| Header, footer, skip link | The app's own layout, `StudioLayout` or `PlatformLayout` | Route layouts |
| `main`, width, spacing | `StudioPage` or `PageMain` | Each page, unless its layout already renders `main` |
| `h1`, description, back link, actions | `StudioPage` props or `PageHeading` | Each page |
| Page background | The `background` prop | `StudioPage`, `PlatformLayout`, `PageMain` or `PageShell` |

## Rules for every page

1. One `main` and one `h1`. The skip link's target must match the `main` id.
2. Never put `PageShell`, a site header or a footer inside a page.
3. Pick a named width: `sm` forms, `md` reading, `lg` default, `xl` lists and tables, `2xl` boards and calendars, `full` for full-width sections. Do not write `max-w-*` on the page.
4. Set a background through the `background` prop, not with fixed or absolute layers. Keep working screens plain unless asked. Check text in light and dark.
5. Keep `<header>` for a card, dialog or section that has its own heading below `h1`. It is correct HTML, so do not replace it with `PageHeading`.
6. The route file loads data and checks access. The screen receives data, links, actions and translated text as props.
7. Leave full-screen tools alone, such as an editor or chat. They need exactly one `main` with an id and `tabIndex={-1}`.

## Finish

Add or update the screen's story, then run the matching checks from the repository's `AGENTS.md`. Check desktop and mobile widths, keyboard focus after "Skip to content" and any changed background in both modes. Then look at the running page and fix what fails:

- One thing leads and the main action is clear at actual size.
- The longest text in every language, empty values and a missing image fit.
- Loading, empty, error and no-permission states look finished.
- The next step, back and retry work, and entered values survive.
- The narrow layout is composed on purpose, without sideways scrolling.

Report the result and any check you could not run.
