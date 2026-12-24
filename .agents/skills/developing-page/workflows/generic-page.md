# Generic page

For any app that installs `@mystudio/ui`, inside or outside this repository. This file has no repository links, so another project can copy it. Adjust paths and import style to that project.

## Requirements

`PageMain` and the page `background` prop need the `@mystudio/ui` release that adds them. Check that the installed package exports `PageMain` from `@mystudio/ui/page-shell` before you use it.

## Set up the app once

1. The root layout owns `html`, `body`, the theme script and providers. Use `PageShell`, or keep the app's own root layout.
2. Each route family has one layout with the header, footer and skip link.
3. Decide who renders `main`: the layout or each page. Do not mix both in one route family.

## Build a page

When pages render `main`:

```tsx
import { Button } from "@mystudio/ui/button";
import { PageHeading } from "@mystudio/ui/page-heading";
import { PageMain } from "@mystudio/ui/page-shell";

export function AccountPage({ labels }: AccountPageProps) {
  const intro = {
    heading: { description: labels.description, level: 1, title: labels.title },
    role: "app-page",
  } as const;
  return (
    <PageMain background={{ effect: "eclipse" }} id="content" width="lg">
      <PageHeading {...intro} actions={<Button href={labels.helpHref}>{labels.help}</Button>} />
      {/* Sections start at h2. */}
    </PageMain>
  );
}
```

When the layout already renders `main`, leave out `PageMain`. Render `PageHeading` and the content only, and pass the background through the layout.

- The skip link must target the `main` id.
- Set `level: 1` on the page's `PageHeading`. Its default is 2.
- `role` on `PageHeading` is a style name. Pass it through an object as above, because linters mistake it for an ARIA role.
- Widths: `sm` forms, `md` reading, `lg` default, `xl` lists, `2xl` boards, `full` for full-width sections.
- If a painted layout covers the page background, add `has-[[data-page-background]]:isolate` to the painted element.
- Wrap these components once if the app needs its own spacing or heading font. Do not repeat overrides on every page.
- The app supplies text, links and data. Do not copy the components into the app.

## In Mezatonline

Its `PageLayout` renders `main`, and `ShellLayout` adds spacing and the page heading. Pages use `ShellLayout`, not `PageMain`. To allow a page background, add a `background` prop to its `PageLayout`.
