import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { AIPromptStarter } from "./AIPromptStarter";

const meta = {
  args: {
    badgeLabel: "Studio",
    hint: (
      <>
        <kbd>Enter</kbd> to send
      </>
    ),
    onChange: fn(),
    onSubmit: fn(),
    placeholder: "What would you like to create?",
    suggestions: [
      { id: "portfolio", label: "My design portfolio", prompt: "Create a design portfolio" },
      { id: "cafe", label: "A menu for my café", prompt: "Create a menu for my café" },
      { id: "event", label: "A page for our event", prompt: "Create a page for our event" },
      { id: "shop", label: "A small online shop", prompt: "Create a small online shop" },
    ],
    suggestionsLabel: "Prompt starters",
    title: "What would you like to create?",
    value: "",
  },
  component: AIPromptStarter,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-chat-prompt-starter",
  title: "UI Old/Sections/Assistant And Chat/AI Prompt Starter",
} satisfies Meta<typeof AIPromptStarter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My design portfolio" }));
    await expect(canvas.getByRole("textbox")).toHaveValue("Create a design portfolio");
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Send message" }));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
  },
  render: function Example(args) {
    const [value, setValue] = useState(args.value);
    return (
      <AIPromptStarter
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        value={value}
      />
    );
  },
};
