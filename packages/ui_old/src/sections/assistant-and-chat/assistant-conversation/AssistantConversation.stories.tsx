import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { AssistantConversation, type AssistantConversationProps } from "./AssistantConversation";

const send = fn();

function EditableConversation(args: AssistantConversationProps) {
  const [value, setValue] = useState(args.composer.value);
  return (
    <AssistantConversation
      {...args}
      composer={{
        ...args.composer,
        onChange: setValue,
        onSubmit: () => {
          send(value);
          setValue("");
        },
        value,
      }}
    />
  );
}

const meta = {
  args: {
    composer: {
      onChange: fn(),
      onSubmit: fn(),
      placeholder: "Continue the conversation…",
      value: "",
    },
    contextLabel: "Private · live context",
    label: "Assistant conversation",
    messages: [
      { id: "question", role: "user", text: "Could you help me polish my summary?" },
      {
        id: "answer",
        role: "assistant",
        text: "Of course. We can work from your existing experience.",
      },
    ],
    note: "You review every change before it is saved.",
    typing: true,
  },
  component: AssistantConversation,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-assistant-conversation",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4913",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Assistant And Chat/Assistant Conversation",
} satisfies Meta<typeof AssistantConversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OwnerThread: Story = { render: (args) => <EditableConversation {...args} /> };

export const OwnerThreadPhone: Story = {
  play: async ({ canvas, userEvent }) => {
    const thread = canvas.getByRole("log", { name: "Assistant conversation" });
    const input = canvas.getByRole("textbox", { name: "Your message" });
    const button = canvas.getByRole("button", { name: "Send message" });
    await expect(thread).toHaveTextContent("Could you help me polish my summary?");
    await expect(thread).toHaveTextContent("Of course. We can work from your existing experience.");
    await expect(canvas.getByRole("status")).toHaveTextContent("Assistant is typing");
    await expect(button).toBeDisabled();
    await userEvent.type(input, "Shorter, please");
    await userEvent.click(button);
    await expect(send).toHaveBeenCalledWith("Shorter, please");
    await expect(input).toHaveValue("");
    await expect(canvas.getByText("You review every change before it is saved.")).toBeVisible();
  },
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 390 }}>
      <EditableConversation {...args} />
    </div>
  ),
};
