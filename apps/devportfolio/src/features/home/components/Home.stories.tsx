import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Home } from "./Home";

const meta = { component: Home, parameters: { layout: "fullscreen" } } satisfies Meta<typeof Home>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { locale: "en" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open portfolio" })).toHaveAttribute(
      "href",
      "/examples/maya-chen",
    );
    await expect(canvas.getByRole("link", { name: "Download sample CV" })).toHaveAttribute(
      "href",
      "/examples/maya-chen/cv.pdf",
    );
  },
};
export const PausedHeadline: Story = {
  args: { locale: "en" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause headline" }));
    await expect(canvas.getByRole("button", { name: "Play headline" })).toBeVisible();
  },
};
export const Turkish: Story = { args: { locale: "tr" } };
