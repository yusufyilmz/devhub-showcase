import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { PanelsTopLeft, PenLine } from "lucide-react";
import { expect, fn, within } from "storybook/test";

import { AISuggestionCard } from "../editors/ai-composer";
import { AssistantFeedback, PublishedSources } from "../portfolio/assistant-tools";
import { AgentCompanion } from "./agent-companion";
import { ChatBubble } from "./chat-bubble";
import { ChatComposer } from "./chat-composer/ChatComposer";
import { ChatTypingIndicator } from "./chat-indicator/ChatTypingIndicator";
import { ChatInput } from "./chat-input/ChatInput";
import { ChatMessageBubble } from "./chat-message/ChatMessageBubble";
import { ChatWindow } from "./chat-window";

const meta = { title: "UI Old/Chat/Chat Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const SuggestionCards: Story = {
  render: () => (
    <div className="flex flex-wrap gap-md">
      <AISuggestionCard
        description="Give the intro a clearer structure."
        icon={<PenLine aria-hidden="true" />}
        onSelect={fn()}
        title="Refine my intro"
      />
      <AISuggestionCard
        description="Bring your best work into focus."
        icon={<PanelsTopLeft aria-hidden="true" />}
        onSelect={fn()}
        title="Organize projects"
      />
    </div>
  ),
};

const send = fn();
function MessageInput({
  disabled = false,
  initial = "",
}: {
  disabled?: boolean;
  initial?: string;
}) {
  const [value, setValue] = useState(initial);
  return (
    <ChatInput
      disabled={disabled}
      onChange={setValue}
      onSend={() => {
        send(value);
        setValue("");
      }}
      value={value}
    />
  );
}

export const InputStates: Story = {
  play: async ({ canvas, userEvent }) => {
    const wide = within(canvas.getByRole("region", { name: "Wide input" }));
    const field = wide.getByRole("textbox", { name: "Message" });
    await userEvent.click(field);
    await userEvent.keyboard("{Enter}");
    await expect(send).not.toHaveBeenCalled();
    await userEvent.type(field, "  ");
    await userEvent.keyboard("{Enter}");
    await expect(send).not.toHaveBeenCalled();
    await userEvent.type(field, "Hello");
    await userEvent.keyboard("{Enter}");
    await expect(send).toHaveBeenCalledWith("  Hello");
    const compact = within(canvas.getByRole("region", { name: "Compact input" }));
    await userEvent.click(compact.getByRole("button", { name: "Clear" }));
    await expect(compact.getByRole("textbox", { name: "Message" })).toHaveValue("");
    const disabled = within(canvas.getByRole("region", { name: "Disabled input" }));
    await expect(disabled.getByRole("button", { name: "Clear" })).toBeDisabled();
  },
  render: () => (
    <div className="grid gap-md">
      <section aria-label="Wide input" className="w-[600px] max-w-full">
        <MessageInput />
      </section>
      <section aria-label="Compact input" className="w-[358px] max-w-full">
        <MessageInput initial="Draft a short introduction" />
      </section>
      <section aria-label="Disabled input" className="w-[358px] max-w-full">
        <MessageInput disabled initial="Saved draft" />
      </section>
    </div>
  ),
};

function StackedExample({ initial = "" }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  return (
    <ChatComposer
      badge="Studio"
      layout="stacked"
      onChange={setValue}
      onSubmit={() => setValue("")}
      value={value}
    />
  );
}

export const ComposerStates: Story = {
  render: () => (
    <div className="grid gap-md">
      <div className="grid w-[726px] max-w-full gap-sm">
        <StackedExample />
        <StackedExample initial="Help me organize my portfolio." />
      </div>
      <div className="grid w-[358px] max-w-full gap-sm">
        <StackedExample />
        <StackedExample initial="Help me organize my portfolio." />
      </div>
    </div>
  ),
};
export const DarkComposer: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  render: () => (
    <div className="w-[726px] max-w-full">
      <StackedExample />
    </div>
  ),
};

export const Bubbles: Story = {
  render: () => (
    <div className="grid gap-md">
      <div className="grid w-[320px] max-w-full gap-sm">
        <ChatBubble enableHover={false} size="md" variant="received">
          I found a way to make your introduction shorter.
        </ChatBubble>
        <ChatBubble enableHover={false} size="md" variant="sent">
          Thank you. I’ll review the suggestion.
        </ChatBubble>
      </div>
      <div className="grid w-[360px] max-w-full gap-sm">
        <ChatMessageBubble
          message={{
            content: "Try a stronger opening sentence.",
            id: "received",
            sender: { id: "studio", name: "Studio" },
            timestamp: new Date("2026-12-08T12:15:00Z"),
          }}
          showStatus={false}
        />
        <ChatMessageBubble
          message={{
            content: "I’ll update the first paragraph.",
            id: "sent",
            isOwn: true,
            sender: { id: "owner", name: "Alex" },
            status: "read",
            timestamp: new Date("2026-12-08T12:17:00Z"),
          }}
          showTimestamp={false}
        />
      </div>
    </div>
  ),
};

export const Typing: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("status")).toHaveLength(2);
  },
  render: () => (
    <div className="grid gap-sm [&_*]:animate-none">
      <div className="w-[161px]">
        <ChatTypingIndicator label="Studio is typing…" users={["Studio"]} />
      </div>
      <div className="w-[198px]">
        <ChatTypingIndicator label="Two people are typing…" users={["Alex", "Sam"]} />
      </div>
    </div>
  ),
};

function StarterWindow() {
  const [value, setValue] = useState("");
  return (
    <ChatWindow
      composer={{ onChange: setValue, onSubmit: () => setValue(""), value }}
      description="Start a conversation about your draft portfolio."
      starters={[
        {
          detail: "Review how you introduce yourself.",
          icon: "pen",
          prompt: "Improve my introduction",
          title: "Improve my intro",
        },
      ]}
      title="What would you like to work on?"
    />
  );
}
export const EmptyWindow: Story = {
  render: () => (
    <div className="grid gap-md">
      <div className="w-[774px] max-w-full">
        <StarterWindow />
      </div>
      <div className="w-[390px] max-w-full">
        <StarterWindow />
      </div>
    </div>
  ),
};
export const DarkWindow: Story = {
  ...EmptyWindow,
  globals: { brand: "default", mode: "dark", theme: "platform" },
};

export const CompanionPlacements: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-md">
      <AgentCompanion agent="studio" label="Studio" placement="composer" />
      <AgentCompanion agent="portfolio" label="Portfolio" placement="composer" />
    </div>
  ),
};

export const FloatingStudio: Story = {
  render: () => (
    <AgentCompanion
      agent="studio"
      autoTips={false}
      label="Open Studio assistant"
      onOpen={fn()}
      placement="floating"
    />
  ),
};

export const FloatingFitness: Story = {
  render: () => (
    <AgentCompanion
      agent="fitness"
      autoTips={false}
      label="Open Fitness assistant"
      onOpen={fn()}
      placement="floating"
    />
  ),
};

export const PublishedReferences: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/example#projects",
    );
    await expect(canvas.getByRole("link", { name: /Open editor/ })).toHaveAttribute(
      "href",
      "/studio/example/edit",
    );
  },
  render: () => (
    <div className="grid gap-md">
      <div className="w-[468px] max-w-full">
        <AssistantFeedback
          editorHref="/studio/example/edit"
          feedback={[
            {
              field: "projects",
              issue: "The project is missing an outcome.",
              needsInput: true,
              recommendation: "Add the result in your own words.",
            },
          ]}
        />
      </div>
      <div className="w-[352px] max-w-full">
        <PublishedSources
          sources={[
            { href: "/example#projects", label: "Projects" },
            { href: "/example#skills", label: "Skills" },
          ]}
        />
      </div>
    </div>
  ),
};
