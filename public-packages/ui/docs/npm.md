# @mystudio/ui

React components and theme styles for Next.js 16, React 19 and Tailwind CSS 4. The npm package includes compiled JavaScript, TypeScript declarations and CSS. Supply your own routes, translations, images and session state.

```sh
npm install @mystudio/ui next@16 react@19 react-dom@19 tailwindcss@4 @tailwindcss/postcss@4
```

Configure `@tailwindcss/postcss` in PostCSS. Import the foundation once in the global stylesheet loaded by your root layout.

```css
@import "@mystudio/ui/foundation.css";
```

Import each component from its own subpath, as listed in the installed `package.json`.

```tsx
import { Button } from "@mystudio/ui/button";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

export function Example() {
  return (
    <ThemeScopeProvider mode="dark" brand="emerald">
      <Button type="button">Continue</Button>
    </ThemeScopeProvider>
  );
}
```

Keep event callbacks in client components. The package includes no story media. The installed package includes `docs/styling.md` with details on theme inheritance, CSS imports and source detection.
