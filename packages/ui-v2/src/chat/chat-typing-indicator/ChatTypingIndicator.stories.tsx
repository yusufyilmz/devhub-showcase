import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatTypingIndicator } from "./ChatTypingIndicator";

const meta = {
  args: { users: ["Alex"] },
  component: ChatTypingIndicator,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Chat Typing Indicator",
} satisfies Meta<typeof ChatTypingIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <ChatTypingIndicator users={["Alex"]} />
      <ChatTypingIndicator users={["Alex", "Sam"]} />
    </div>
  ),
};

export const Hidden: Story = {
  args: { isVisible: false },
};
