import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatTyping } from "./ChatTyping";

const meta = {
  args: { bubble: false, size: "md" },
  argTypes: {
    bubble: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  component: ChatTyping,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Typing",
} satisfies Meta<typeof ChatTyping>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div className="flex flex-col items-start gap-2" key={size}>
          <ChatTyping size={size} />
          <ChatTyping bubble size={size} />
        </div>
      ))}
    </div>
  ),
};

export const Static: Story = {
  decorators: [
    (Story) => (
      <div data-animation="none">
        <Story />
      </div>
    ),
  ],
};

export const Indicator: Story = {
  args: { bubble: true, users: ["Alex"] },
};

export const Multiple: Story = {
  args: { bubble: true, users: ["Alex", "Sam"] },
};

export const Hidden: Story = {
  args: { isVisible: false, users: ["Alex"] },
};
