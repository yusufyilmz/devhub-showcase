import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioChat } from "./PortfolioChatDialog";

const meta = {
  args: {
    identity: "story-widget",
    name: "Alex",
    revision: 1,
    send: fn(async () => "Alex works on design systems."),
  },
  component: PortfolioChat,
} satisfies Meta<typeof PortfolioChat>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Ask: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask about Alex" }));
    await userEvent.type(canvas.getByRole("textbox", { name: "Your question" }), "Skills?{Enter}");
    await expect(await canvas.findByText("Alex works on design systems.")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clear conversation" }));
  },
};
export const Stop: Story = {
  args: { revision: 2, send: fn(() => new Promise<never>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask about Alex" }));
    await userEvent.type(canvas.getByRole("textbox", { name: "Your question" }), "Skills?{Enter}");
    await expect(await canvas.findByRole("status")).toHaveTextContent("Assistant is typing");
    await userEvent.click(canvas.getByRole("button", { name: "Stop generating" }));
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Clear conversation" }));
  },
};
