import type { Preview } from "@storybook/react-vite";

import { appearanceOptions } from "@mydevstudio/ui/theme/appearance";

// Storybook coerces bare numbers and drops decimal strings with units from shared URLs.
export const iconSizes = [12, 16, 20, 24, 32, 40, 48, 64];
export const iconStrokes = [0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4].map((width) => ({
  title: `${width}px`,
  value: `${width}px`.replace(".", "_"),
  width,
}));

export const settings = {
  globalTypes: {
    brand: {
      description: "Brand color",
      toolbar: {
        dynamicTitle: true,
        icon: "paintbrush",
        items: ["default", ...appearanceOptions.brand],
      },
    },
    iconColor: {
      description: "Icon color",
      toolbar: {
        dynamicTitle: true,
        icon: "star",
        items: ["auto", ...appearanceOptions["icon-color"]],
      },
    },
    iconScaling: {
      description: "Icon stroke scaling",
      toolbar: {
        icon: "ruler",
        items: [
          { title: "Scaled", value: "scale" },
          { title: "Fixed", value: "fixed" },
        ],
      },
    },
    iconSize: {
      description: "Icon size",
      toolbar: {
        dynamicTitle: true,
        icon: "expand",
        items: iconSizes.map((value) => `${value}px`),
      },
    },
    iconStroke: {
      description: "Icon stroke width",
      toolbar: {
        dynamicTitle: true,
        icon: "edit",
        items: iconStrokes.map(({ title, value }) => ({ title, value })),
      },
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
        items: ["auto", ...appearanceOptions.radius],
      },
    },
    shadow: {
      description: "Shadow",
      toolbar: {
        dynamicTitle: true,
        icon: "contrast",
        items: ["auto", ...appearanceOptions.shadow],
      },
    },
    spacing: {
      name: "Density",
      toolbar: {
        dynamicTitle: true,
        icon: "grow",
        items: ["auto", ...appearanceOptions.spacing],
      },
    },
    theme: {
      description: "Interface theme",
      toolbar: { dynamicTitle: true, icon: "component", items: [...appearanceOptions.theme] },
    },
  },
  initialGlobals: {
    // Figma masters use the platform palette, so stories and Chromatic baselines start there.
    brand: "default",
    iconColor: "auto",
    iconScaling: "scale",
    iconSize: "24px",
    iconStroke: "2px",
    mode: "light",
    motion: "system",
    radius: "auto",
    shadow: "auto",
    spacing: "auto",
    theme: "platform",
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
