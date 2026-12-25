import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ThemePreview } from "./ThemePreview";

const meta = { component: ThemePreview, parameters: { layout: "fullscreen" } } satisfies Meta<
  typeof ThemePreview
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { locale: "en" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: /Your theme/ })).toBeVisible();
  },
};
export const Turkish: Story = { args: { locale: "tr" } };
