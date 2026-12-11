import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatContextBadge } from "./ChatContextBadge";

const meta = {
  args: { label: "Studio" },
  component: ChatContextBadge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Chat Context Badge",
} satisfies Meta<typeof ChatContextBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <ChatContextBadge label="Studio" />
      <ChatContextBadge label="Portfolio" />
      <ChatContextBadge icon={null} label="No icon" />
    </div>
  ),
};
