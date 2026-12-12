import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { cn } from "cn";
import { expect, fn } from "storybook/test";

import { Button } from "../../actions/button";
import { figmaDesign } from "../../story-helpers/figmaDesign";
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
  const [sent, setSent] = useState<{ id: number; text: string }[]>([]);
  const started = Boolean(args.started || sent.length);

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
            setSent((messages) => [...messages, { id: messages.length, text: value }]);
            setValue("");
          },
          value,
        }}
        started={started}
      >
        {args.children}
        {sent.map((message) => (
          <ChatBubble arriving className="max-w-3/4" key={message.id} variant="sent">
            {message.text}
          </ChatBubble>
        ))}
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
  parameters: { design: figmaDesign("998:21007"), layout: "padded" },
  render: (args) => <InteractiveWindow {...args} />,
  tags: ["autodocs"],
  title: "UI/Chat/Chat Window",
} satisfies Meta<typeof ChatWindow>;

export default meta;
type Story = StoryObj<typeof meta>;

const phone = { isRotated: false, value: "phone" };

export const Default: Story = { parameters: { design: figmaDesign("998:21008") } };

export const StudioCompact: Story = {
  globals: { viewport: phone },
  parameters: { design: figmaDesign("998:21088") },
};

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
  globals: { mode: "dark", viewport: phone },
  parameters: { design: figmaDesign("998:21242") },
};

export const PortfolioWide: Story = {
  args: PortfolioCompact.args,
  globals: { mode: "dark" },
  parameters: { design: figmaDesign("998:21162") },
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
  parameters: { design: figmaDesign("1690:3110") },
};

export const PortfolioConversationCompact: Story = {
  ...Conversation,
  globals: { viewport: phone },
  parameters: { design: figmaDesign("1690:3145") },
};

export const StudioConversation: Story = {
  args: {
    children: (
      <>
        <ChatBubble className="max-w-3/4" variant="sent">
          Help me refine my summary.
        </ChatBubble>
        <ChatBubble className="max-w-3/4 justify-self-start">
          Start with the problem you solve and name a recent project that shows how you work.
        </ChatBubble>
      </>
    ),
    fit: true,
    started: true,
  },
  parameters: { design: figmaDesign("998:21316") },
};

export const StudioConversationCompact: Story = {
  ...StudioConversation,
  globals: { viewport: phone },
  parameters: { design: figmaDesign("998:21354") },
};

export const StarterToConversation: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Refine my summary/ }));
    const field = canvas.getByRole("textbox", { name: "Your message" });
    await expect(field).toHaveValue("Help me refine my summary.");
    await expect(field).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("region", { name: "Conversation" })).toHaveTextContent(
      "Help me refine my summary.",
    );
    await expect(field).toHaveFocus();
  },
};

const history = Array.from({ length: 12 }, (_, i) => `Earlier message ${i + 1}`);

function StreamingThread(args: ChatWindowProps) {
  const [reply, setReply] = useState("");
  return (
    <InteractiveWindow
      {...args}
      fit
      started
      status={
        <Button
          onClick={() => setReply((text) => (text ? `${text} experience` : "Relevant"))}
          type="button"
        >
          Simulate token
        </Button>
      }
    >
      {history.map((text) => (
        <ChatBubble key={text}>{text}</ChatBubble>
      ))}
      {reply && <ChatBubble arriving>{reply}</ChatBubble>}
    </InteractiveWindow>
  );
}

export const Streaming: Story = {
  play: async ({ canvas, userEvent }) => {
    const thread = canvas.getByRole("region", { name: "Conversation" });
    const next = canvas.getByRole("button", { name: "Simulate token" });
    const historyItem = canvas.getByText("Earlier message 1");
    await expect(historyItem).not.toHaveAttribute("data-arriving");
    await userEvent.click(next);
    const reply = canvas.getByText("Relevant");
    await expect(reply).toHaveAttribute("data-arriving");
    thread.scrollTop = 42;
    await userEvent.click(next);
    await expect(canvas.getByText("Relevant experience")).toBe(reply);
    await expect(thread.scrollTop).toBe(42);
  },
  render: (args) => <StreamingThread {...args} />,
};
