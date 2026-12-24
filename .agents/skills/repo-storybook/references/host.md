# repo-storybook in this repository

- Follow the [Storybook rules](../../../../AGENTS.md#storybook) and the [story structure](../../../../docs/conventions.md#storybook-structure). For many variants use `GroupedVariantGallery`, as in [Button](../../../../public-packages/ui/src/actions/button/Button.stories.tsx).
- `pnpm storybook` serves the combined preview with Studio providers on port 6006.
- Test one file in Chromium, replacing the path:

```sh
STORYBOOK_SCOPE=combined pnpm test:storybook public-packages/ui/src/actions/button/Button.stories.tsx
```

- For missing stories, preview issues, catalog links or builds, use the [host map](map.md).
