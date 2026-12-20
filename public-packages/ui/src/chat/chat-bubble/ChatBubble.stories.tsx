import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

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
  title: "UI/Chat/Chat Bubble",
} satisfies Meta<typeof ChatBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Arrival: Story = { args: { arriving: true } };

export const Default: Story = {};

export const Variants: Story = {
  play: async ({ canvas }) => {
    const sent = canvas.getByText(/^sent:/);
    const received = canvas.getByText(/^received:/);
    const sentShadow = getComputedStyle(sent).boxShadow;
    await expect(sentShadow).not.toBe("none");
    await expect(sentShadow).not.toEqual(getComputedStyle(received).boxShadow);
  },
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

export const VariantMatrix: Story = {
  render: (args) => (
    <div className="grid max-w-5xl gap-md">
      {(["received", "sent", "system"] as const).map((variant) => (
        <div className="grid items-start gap-sm sm:grid-cols-3" key={variant}>
          {(["sm", "md", "lg"] as const).map((size) => (
            <ChatBubble className="m-0" key={size} size={size} variant={variant}>
              {args.children}
            </ChatBubble>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const LongMessage: Story = {
  args: {
    children:
      "This conversation is narrow. Long words such as workspace-request-with-a-very-long-identifier still wrap.",
  },
  render: (args) => (
    <div className="w-60">
      <ChatBubble {...args} />
    </div>
  ),
};
