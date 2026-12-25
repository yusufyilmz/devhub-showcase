import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { HeroHeading } from "./HeroHeading";

const meta = { component: HeroHeading, parameters: { layout: "fullscreen" } } satisfies Meta<
  typeof HeroHeading
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { actions: null, children: "Show your work online.", locale: "en" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause headline" }));
    await expect(canvas.getByRole("button", { name: "Play headline" })).toBeVisible();
  },
};
export const Turkish: Story = {
  args: { actions: null, children: "İşlerini internette sergile.", locale: "tr" },
};
