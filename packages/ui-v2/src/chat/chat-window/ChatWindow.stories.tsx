import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { cn } from "cn";
import { expect, fn } from "storybook/test";

import { ChatBubble } from "../chat-bubble";
import type { ChatStarterOption } from "../chat-starters";
import { ChatWindow, type ChatWindowProps } from "./ChatWindow";

const studioStarters: ChatStarterOption[] = [
  {
    detail: "Find the right words.",
    icon: "pen",
    prompt: "Help me refine my summary.",
    title: "Refine my summary",
  },
  {
    detail: "Make the work shine.",
    icon: "lines",
    prompt: "Polish the copy on my project pages.",
    title: "Polish project copy",
  },
  {
    detail: "Bring it all together.",
    icon: "layout",
    prompt: "Help me organize my portfolio.",
    title: "Organize my portfolio",
  },
];
const portfolioQuestions: ChatStarterOption[] = [
  {
    detail: "See the featured work.",
    icon: "layout",
    prompt: "Show me the featured projects.",
    title: "Featured projects",
  },
  {
    detail: "Roles and highlights.",
    icon: "lines",
    prompt: "What is the work experience?",
    title: "Experience",
  },
  {
    detail: "Tools and strengths.",
    icon: "pen",
    prompt: "What skills do you have?",
    title: "Skills",
  },
];

function InteractiveWindow(args: ChatWindowProps) {
  const [value, setValue] = useState(args.composer.value);
  const [sent, setSent] = useState("");
  const started = Boolean(args.started || sent);

  return (
    <div className={cn("mx-auto w-full", args.fit && "h-[460px]")}>
      <ChatWindow
        {...args}
        composer={{
          ...args.composer,
          onChange(next) {
            args.composer.onChange(next);
            setValue(next);
          },
          onSubmit() {
            args.composer.onSubmit();
            setSent(value);
            setValue("");
          },
          value,
        }}
        started={started}
      >
        {args.children}
        {sent && (
          <ChatBubble className="max-w-3/4" variant="sent">
            {sent}
          </ChatBubble>
        )}
      </ChatWindow>
    </div>
  );
}

const meta = {
  args: {
    composer: {
      onChange: fn(),
      onSubmit: fn(),
      placeholder: "What would you like to create?",
      value: "",
    },
    description: "A creative partner for your corner of the web.",
    eyebrow: "Studio assistant",
    note: "You review every change before it is saved.",
    starters: studioStarters,
    title: "Where would you",
    titleAccent: "like to start?",
  },
  component: ChatWindow,
  parameters: { layout: "padded" },
  render: (args) => <InteractiveWindow {...args} />,
  tags: ["autodocs"],
  title: "UI V2/Chat/Chat Window",
} satisfies Meta<typeof ChatWindow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PortfolioCompact: Story = {
  args: {
    composer: { ...meta.args.composer, placeholder: "Ask about this portfolio…" },
    context: "portfolio",
    description: "Ask about published experience, projects and skills.",
    eyebrow: "Portfolio assistant",
    note: "Answers come only from the published portfolio.",
    starters: portfolioQuestions,
    title: "What would you like to know",
    titleAccent: "about Alex?",
  },
  globals: { mode: "dark", viewport: { isRotated: false, value: "phone" } },
};

export const Conversation: Story = {
  args: {
    children: (
      <>
        <ChatBubble className="max-w-3/4" variant="sent">
          What projects are featured?
        </ChatBubble>
        <ChatBubble className="max-w-3/4 justify-self-start">
          Alex designed Atlas, a workspace for planning and sharing team projects.
        </ChatBubble>
      </>
    ),
    composer: { ...meta.args.composer, placeholder: "Ask a follow-up…" },
    context: "portfolio",
    fit: true,
    started: true,
  },
};

export const StarterToConversation: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Refine my summary/ }));
    const field = canvas.getByRole("textbox", { name: "Your message" });
    await expect(field).toHaveValue("Help me refine my summary.");
    await userEvent.click(field);
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("region", { name: "Conversation" })).toHaveTextContent(
      "Help me refine my summary.",
    );
    await expect(field).toHaveFocus();
  },
};
