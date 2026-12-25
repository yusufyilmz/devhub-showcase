# Studio page

For signed-in screens under `/studio`. The [Studio layout](../../../../apps/devstudio/src/app/studio/layout.tsx) already adds the header, footer and skip link.

1. Read the [Studio app workflow](../../repo-development/workflows/studio.md). For a ticket or a new user-facing page, also read [product direction](../../repo-product-direction/SKILL.md).
2. Add the route in `apps/devstudio/src/app/studio/<path>/page.tsx`. Check access on the server, load the data and set `metadata`.
3. Put the screen in `apps/devstudio/src/features/<domain>/components`. PageForge editor screens belong in `packages/pageforge/src/editor`.
4. Render `StudioPage`:

```tsx
import { Button } from "@mystudio/ui/button";
import { StudioPage } from "@mystudio/ui/studio";

export function BoardsView({ labels, links }: BoardsViewProps) {
  return (
    <StudioPage
      actions={<Button href={links.create}>{labels.create}</Button>}
      back={{ href: links.studio, label: labels.studio }}
      description={labels.description}
      title={labels.title}
      width="xl"
    >
      {/* Sections start at h2. */}
    </StudioPage>
  );
}
```

- Keep the default id. `StudioLayout` links its skip link to `admin-content`.
- For the card-style heading, leave out `title` and render `PageBanner` from `@mystudio/ui/page-banner` as the first child.
- Add English and Turkish text to the [message catalogs](../../../../docs/conventions.md#interface-text).
- Error, empty and "not found" screens on the same route use `StudioPage` too.
- Add the feature to the [manual testing guide](../../manual-feature-guide/SKILL.md).
