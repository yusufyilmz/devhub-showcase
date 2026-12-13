import "../studio-chat.css";

import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Save } from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import type { StudioChatScreenOptions } from "../types";
import { StudioChatScreen } from "./StudioChatScreen";

function Preview({ visitor }: Pick<StudioChatScreenOptions, "visitor">) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { id: number; role: "user" | "assistant"; text: string }[]
  >([]);
  return (
    <StudioChatScreen
      actions={
        visitor ? undefined : (
          <Button variant="outline">
            <Save aria-hidden="true" />
            <span className="max-sm:sr-only">Save draft</span>
          </Button>
        )
      }
      busy={false}
      disabled={false}
      editorHref="/studio"
      message={message}
      messages={messages}
      notice={
        visitor
          ? "This preview uses a fictional portfolio."
          : "Review every proposal. Nothing saves automatically."
      }
      onMessageChange={setMessage}
      onReset={() => {
        setMessage("");
        setMessages([]);
      }}
      onStop={() => setMessage("")}
      onSubmit={() => {
        setMessages([
          { id: 1, role: "user", text: message },
          {
            id: 2,
            role: "assistant",
            text: visitor
              ? "Alex designed Atlas, a workspace for planning and sharing team projects."
              : "Let's refine your summary using the experience already in your portfolio. Review the proposed changes before applying them.",
          },
        ]);
        setMessage("");
      }}
      visitor={visitor}
    />
  );
}
const meta = {
  component: Preview,
  id: "ui-old-chat-studio-chat-screen",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Chat/Studio Chat Screen",
} satisfies Meta<typeof Preview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1531",
    },
  },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", {
      level: 1,
      name: "Where would you like to start?",
    });
    await expect(heading).toHaveAttribute("data-heading-variant", "theme-accent");
  },
};
export const PortfolioVisitor: Story = {
  args: { visitor: { href: "/?path=/story/pages-portfolio--designer", name: "Alex Morgan" } },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1940-1526",
    },
  },
};
