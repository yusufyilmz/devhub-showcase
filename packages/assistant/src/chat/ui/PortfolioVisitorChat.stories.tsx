import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioVisitorChat } from "./PortfolioVisitorChat";

const meta = {
  args: {
    answerPremiumChat: fn(async () => "Alex built a community calendar."),
    identity: { id: "story-portfolio", name: "Alex", revision: 1 },
    isMainPortfolio: false,
    sources: <a href="#projects">Projects</a>,
    username: "alex",
  },
  component: PortfolioVisitorChat,
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof PortfolioVisitorChat>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Welcome: Story = {};
export const Conversation: Story = {
  args: { identity: { ...meta.args.identity, revision: 2 } },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Featured projects/ }));
    await expect(canvas.getByRole("textbox")).toHaveValue("What projects are featured?");
    await userEvent.click(canvas.getByRole("button", { name: "Send message" }));
    await expect(await canvas.findByText("Alex built a community calendar.")).toBeVisible();
    await expect(args.answerPremiumChat).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "New chat" }));
    await expect(canvas.queryByRole("log")).toBeNull();
  },
};
export const Unavailable: Story = {
  args: {
    answerPremiumChat: fn(async () => {
      throw new Error("Unavailable");
    }),
    identity: { ...meta.args.identity, revision: 3 },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox"), "What skills are listed?{Enter}");
    await expect(await canvas.findByRole("alert")).toHaveTextContent("unavailable");
    await userEvent.click(canvas.getByRole("button", { name: "New chat" }));
  },
};
