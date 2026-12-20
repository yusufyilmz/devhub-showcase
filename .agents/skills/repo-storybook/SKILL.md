---
name: repo-storybook
description: "Use when writing, finding or testing Storybook stories for shared UI
  or Studio views, or fixing discovery, decorators, aliases or Next.js stand-ins
  in apps/storybook-app."
---

# Storybook stories

Before UI edits, follow the [Storybook rules](../../../AGENTS.md#storybook) (`/component-docs` then `/write-stories`). Keep `*.stories.tsx` beside the component or view. Preserve titles and named exports to keep links working.

Follow the [story structure](../../../docs/conventions.md#storybook-structure). Use typed args, fictional fixtures and stub callbacks. For many UI variants, use labeled groups in `GroupedVariantGallery` as in [Button](../../../public-packages/ui/src/actions/button/Button.stories.tsx). Test interactions with `play` and accessible queries.

Run `pnpm storybook` from the root for the combined preview with Studio providers on port 6006. Check phone and desktop in light, dark and an alternate theme. Replace the path to test one file in Chromium.

```sh
STORYBOOK_SCOPE=combined pnpm test:storybook public-packages/ui/src/actions/button/Button.stories.tsx
```

For missing stories, preview issues, catalog links or builds, use the [host map](references/map.md). Report the scope, checks run and any gaps.
