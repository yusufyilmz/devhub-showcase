import type { Meta, StoryObj } from "@storybook/react-vite";
import { Mail } from "lucide-react";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { AppearanceOptions } from "../../theme/appearance";
import { createThemeStore } from "../../theme/providers";
import { PageProviders } from "./PageProviders";

// A separate key keeps the preview's own theme untouched.
const store = createThemeStore({ storageKey: "storybook:page-providers", version: 1 });

const meta = {
  args: { accent: "cyan", children: "Page content", defaultMode: "light", store },
  component: PageProviders,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof PageProviders>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TranslatedAppearance: Story = {
  args: {
    appearanceLabels: {
      locale: "tr",
      search: "Görünümde ara",
      searchPlaceholder: "Ayarlarda ara…",
    },
    children: <AppearanceOptions />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByPlaceholderText("Ayarlarda ara…")).toBeVisible();
  },
};

export const IconDefaults: Story = {
  args: {
    children: <Mail aria-label="Mail" role="img" />,
    icons: { size: 40, strokeWidth: 1.5 },
  },
  play: async ({ canvas }) => {
    const icon = canvas.getByRole("img", { name: "Mail" });
    await expect(icon).toHaveAttribute("width", "40");
    await expect(icon).toHaveAttribute("stroke-width", "1.5");
  },
};

export const AllVariants: StoryObj = {
  render: () => (
    <StoryGallery stories={{ Default, default: meta, IconDefaults, TranslatedAppearance }} />
  ),
};
