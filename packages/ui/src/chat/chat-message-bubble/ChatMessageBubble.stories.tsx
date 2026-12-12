import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatMessageBubble } from "./ChatMessageBubble";

const meta = {
  args: {
    children: "Of course. We can work from your existing experience.",
    sender: "Alex",
    showSenderStatus: true,
    status: "online",
    time: "10:24 AM",
    variant: "received",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["received", "sent"] },
  },
  component: ChatMessageBubble,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Message Bubble",
} satisfies Meta<typeof ChatMessageBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Arrival: Story = { args: { arriving: true } };

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-6">
      <ChatMessageBubble {...args} />
      <ChatMessageBubble {...args} delivery="read" sender="You" time="10:25 AM" variant="sent">
        Could you help me polish my summary?
      </ChatMessageBubble>
    </div>
  ),
};

export const Sent: Story = {
  args: {
    children: "Could you help me polish my summary?",
    delivery: "read",
    sender: "You",
    variant: "sent",
  },
};
