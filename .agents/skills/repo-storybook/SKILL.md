---
name: repo-storybook
description: "Use when writing, finding or testing Storybook stories for shared UI or app views, or fixing discovery, decorators, aliases or Next.js stand-ins in the Storybook app."
---

# Storybook stories

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Before UI edits, follow the Storybook rules in `AGENTS.md` (`/component-docs` then `/write-stories`, where installed). Keep `*.stories.tsx` beside the component or view. Preserve titles and named exports to keep links working.

Use typed args, fictional fixtures and stub callbacks. For many UI variants, show labeled groups in one story. Test interactions with `play` and accessible queries.

Run the repository's Storybook script from the root. Check phone and desktop in light, dark and an alternate theme, then run the story tests for the changed files.

For missing stories, preview issues, catalog links or builds, start at the Storybook app's config. Report the scope, checks run and any gaps.
