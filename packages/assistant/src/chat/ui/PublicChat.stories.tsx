import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PublicChat } from "./PublicChat";

const meta = {
  args: { locale: "en" },
  component: PublicChat,
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof PublicChat>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Guest: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox"), "Where can I change my theme?{Enter}");
    await expect(await canvas.findByText(/Open appearance in/)).toBeVisible();
    await expect(canvas.getByRole("link", { name: /Sign in/ })).toHaveAttribute("href", "/login");
  },
};
export const Turkish: Story = { args: { locale: "tr" } };
