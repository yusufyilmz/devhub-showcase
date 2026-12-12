import type { Preview } from "@storybook/react-vite";

import { themeOptions } from "@shared/config/theme";

export const settings = {
  globalTypes: {
    brand: {
      description: "Semantic color palette",
      toolbar: { dynamicTitle: true, icon: "paintbrush", items: [...themeOptions.brand] },
    },
    mode: {
      description: "Color mode",
      toolbar: { dynamicTitle: true, icon: "circlehollow", items: ["light", "dark"] },
    },
    motion: {
      description: "Follow the OS preference or reduce motion in this preview",
      toolbar: { dynamicTitle: true, icon: "play", items: ["system", "reduced"] },
    },
    radius: {
      toolbar: {
        dynamicTitle: true,
        icon: "outline",
        items: ["square", "small", "base", "rounded", "pill"],
      },
    },
    spacing: {
      name: "Density",
      toolbar: {
        dynamicTitle: true,
        icon: "grow",
        items: [...themeOptions.spacing],
      },
    },
  },
  initialGlobals: {
    // Figma masters use the platform palette, so stories and Chromatic baselines start there.
    brand: "platform",
    mode: "light",
    motion: "system",
    radius: "base",
    spacing: "comfortable",
  },
  parameters: {
    a11y: { test: "todo" },
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    viewport: {
      options: {
        desktop: { name: "Desktop", styles: { height: "900px", width: "1440px" } },
        phone: { name: "Phone", styles: { height: "844px", width: "390px" } },
        tablet: { name: "Tablet", styles: { height: "1024px", width: "768px" } },
      },
    },
  },
} satisfies Preview;
