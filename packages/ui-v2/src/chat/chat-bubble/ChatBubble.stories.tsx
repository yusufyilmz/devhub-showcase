import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatBubble } from "./ChatBubble";

const meta = {
  args: { children: "Your message goes here.", size: "md", variant: "received" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["received", "sent", "system"] },
  },
  component: ChatBubble,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Chat/ChatBubble",
} satisfies Meta<typeof ChatBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-3">
      {(["received", "sent", "system"] as const).map((variant) => (
        <ChatBubble {...args} key={variant} variant={variant}>
          {variant}: Your message goes here.
        </ChatBubble>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex w-full max-w-md flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ChatBubble {...args} key={size} size={size}>
          Size {size}: Your message goes here.
        </ChatBubble>
      ))}
    </div>
  ),
};
