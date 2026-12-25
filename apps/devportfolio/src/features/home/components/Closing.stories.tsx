import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Closing } from "./Closing";

const meta = { component: Closing, parameters: { layout: "fullscreen" } } satisfies Meta<
  typeof Closing
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { locale: "en", startHref: "/start" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Start your portfolio" })).toHaveAttribute(
      "href",
      "/start",
    );
  },
};
export const Turkish: Story = { args: { locale: "tr", startHref: "/start?lang=tr" } };
