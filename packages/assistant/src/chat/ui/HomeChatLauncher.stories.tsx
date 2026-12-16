import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { HomeChatLauncher } from "./HomeChatLauncher";

const meta = { component: HomeChatLauncher } satisfies Meta<typeof HomeChatLauncher>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Starter: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Refine my summary/ }));
    await expect(canvas.getByRole("textbox")).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Send message" })).toBeEnabled();
  },
};
export const Turkish: Story = { args: { locale: "tr" } };
