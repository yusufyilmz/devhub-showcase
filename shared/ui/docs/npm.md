# @mydevstudio/ui

React components and theme styles for Next.js 16, React 19 and Tailwind CSS 4. This package ships TypeScript, TSX and CSS source. Use it with a bundler that transpiles those files. Supply your own routes, translations, images and session state.

```sh
npm install @mydevstudio/ui next@16 react@19 react-dom@19 tailwindcss@4 @tailwindcss/postcss@4
```

Add `"@mydevstudio/ui"` to `transpilePackages` in your Next.js configuration. Configure `@tailwindcss/postcss` in PostCSS. Import the foundation once in the global stylesheet loaded by your root layout.

```css
@import "@mydevstudio/ui/foundation.css";
```

Import each component from its own subpath, as listed in the installed `package.json`.

```tsx
import { Button } from "@mydevstudio/ui/button";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

export function Example() {
  return (
    <ThemeScope mode="dark" brand="emerald">
      <Button type="button">Continue</Button>
    </ThemeScope>
  );
}
```

Keep event callbacks in client components. The package includes no story media. The installed package includes `docs/styling.md` with details on theme inheritance, CSS imports and source detection.
