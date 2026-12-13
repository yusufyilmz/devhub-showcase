import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AppearanceOptions } from "./AppearanceOptions";

const meta = {
  component: AppearanceOptions,
  tags: ["autodocs"],
  title: "UI Old/Theme/Appearance Options",
} satisfies Meta<typeof AppearanceOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const icons = canvas.getByRole("group", { name: "Icon color" });
    await expect(icons.querySelector('[data-icon-color="primary"] svg')).toBeInTheDocument();
    const palette = canvas.getByRole("group", { name: "Palette" });
    for (const name of ["burgundy", "graphite", "copper", "aurora"]) {
      const choice = palette.querySelector(`[data-preview-palette="${name}"]`);
      await expect(choice).toHaveAttribute("data-value", name);
    }
  },
};
