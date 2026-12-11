import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AppearanceOptions } from "./AppearanceOptions";

const meta = {
  component: AppearanceOptions,
  tags: ["autodocs"],
  title: "UI V2/Effects/Appearance Options",
} satisfies Meta<typeof AppearanceOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const palette = canvas.getByRole("group", { name: "Palette" });
    for (const name of ["burgundy", "graphite", "copper", "aurora", "studio"]) {
      const choice = palette.querySelector(`[data-preview-palette="${name}"]`);
      await expect(choice).toHaveAttribute("data-value", name);
    }
  },
};
