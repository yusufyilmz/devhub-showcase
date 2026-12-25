import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThemePreview } from "./ThemePreview";

const meta = {
  args: {
    appearance: { accent: "cyan", defaultTheme: "light" },
    mode: "light",
    sample: {
      experienceLabel: "Experience",
      location: "Barcelona",
      name: "Alex Morgan",
      position: "Designer at Fieldwork Studio",
      summary: "I design software for libraries.",
      title: "Product designer",
    },
  },
  component: ThemePreview,
  parameters: { layout: "padded" },
  title: "PageForge/Portfolio/Appearance/Theme Preview",
} satisfies Meta<typeof ThemePreview>;

export default meta;

export const Light: StoryObj<typeof meta> = {};

export const DarkPaper: StoryObj<typeof meta> = {
  args: { appearance: { accent: "violet", defaultTheme: "light", theme: "paper" }, mode: "dark" },
};
