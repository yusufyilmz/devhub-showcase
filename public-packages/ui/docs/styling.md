# Styling and themes

## Load the foundation

Use the Tailwind CSS 4 integration for your build tool. In Next.js, configure `@tailwindcss/postcss`. In Vite, use `@tailwindcss/vite`. Import the UI foundation once in the stylesheet loaded by your root layout.

```css
@import "@mydevstudio/ui/foundation.css";
```

The [foundation](../src/styles/foundation.css) loads Tailwind, tokens, surfaces and utilities. Its `@source` includes the package’s own components. If a folder of app code is outside Tailwind’s scan, add a separate `@source` path relative to your stylesheet. For example, use `@source "..";` in `src/styles/globals.css` to include `src`.

| Optional import | When to use it |
| --- | --- |
| `@mydevstudio/ui/browser-base.css` | Adopt the library’s browser defaults. |
| `@mydevstudio/ui/document.css` | Adopt the library’s document layout and scrolling rules. |
| `cn` from `@mydevstudio/ui/cn` | Merge classes so a caller can override density and text utilities. This helper loads no CSS. |

Components import their own custom styles. Keep their CSS imports in the consuming build. If the component renders without its custom classes, check the stylesheet import. If a utility is missing, check source discovery and the class spelling.

## Choose a theme

Set `data-theme` and `data-mode` on the document root for global defaults. For example, `<html data-theme="platform" data-mode="light">` selects the light platform palette. Resolve a system preference to light or dark in the app. Add `data-brand` for a color override.

Use `ThemeScope` from `@mydevstudio/ui/theme-scope` when a preview needs a different appearance. It writes attributes on its own element. Omitted values inherit from the surrounding scope. A child scope can change density without changing the document or a neighboring preview.

```tsx
import type { ReactNode } from "react";

import { ThemeScope } from "@mydevstudio/ui/theme-scope";

export function PaperPreview({ children }: { children: ReactNode }) {
  return (
    <ThemeScope theme="paper" mode="light" appearance={{ spacing: "compact" }}>
      <div className="grid gap-md rounded-lg bg-card p-md text-card-foreground">{children}</div>
    </ThemeScope>
  );
}
```

For available choices, see the [scope props](../src/theme/theme-scope/types.ts) and [appearance options](../src/theme/model/appearance.ts). Use semantic pairs such as `bg-primary text-primary-foreground`. Use `text-destructive-text` for readable validation messages and `text-destructive` for accents.

## Check a host integration

- Switch between light and dark, then try another brand. Check text, disabled controls and keyboard focus.
- Change density and verify spacing. The named utilities include `gap-md`. For an axis-specific gap, use `gap-x-(--spacing-lg)`.
- Put a light preview inside a dark page and check that sibling colors stay unchanged.
- Test reduced motion, narrow screens and long translated labels. Verify the app restores preferences on reload if it promises persistence.
