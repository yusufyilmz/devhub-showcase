import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ChatSection } from "./ChatSection";

const meta = {
  args: {
    handleSendMessage: fn(),
    identity: { id: "story-alex", name: "Alex", revision: 1 },
    portfolioChatHref: "/alex/chat",
  },
  component: ChatSection,
} satisfies Meta<typeof ChatSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Referral: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Referral Chat" }));
    await expect(canvas.getByRole("dialog", { name: "Referral assistant" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Close chat" }));
    await expect(canvas.getByRole("link", { name: "Portfolio assistant" })).toHaveAttribute(
      "href",
      "/alex/chat",
    );
  },
};
