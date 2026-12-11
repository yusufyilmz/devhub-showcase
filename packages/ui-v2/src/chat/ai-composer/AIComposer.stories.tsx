import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AIComposer } from "./AIComposer";

const prompts = ["Polish the hero copy for my portfolio", "Refine my project descriptions"];

const meta = {
  args: {
    onChange: fn(),
    onPickPrompt: fn(),
    onRetry: fn(),
    onSubmit: fn(),
    prompts,
    status: "idle",
    value: "",
  },
  component: AIComposer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/AI Composer",
} satisfies Meta<typeof AIComposer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const States: Story = {
  render: (args) => (
    <div className="flex w-[640px] max-w-full flex-col gap-4">
      <AIComposer {...args} status="typing" value="Polish the hero copy" />
      <AIComposer {...args} status="generating" value="Polish the hero copy" />
      <AIComposer {...args} status="error" value="Polish the hero copy" />
    </div>
  ),
};
