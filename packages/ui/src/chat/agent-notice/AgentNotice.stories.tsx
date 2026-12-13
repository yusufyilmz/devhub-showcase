import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AgentNotice } from "./AgentNotice";

const meta = {
  args: {
    actionLabel: "Open workspace",
    message:
      "Want to work on your portfolio? Open your workspace to edit your profile and CV in one place.",
    onAction: fn(),
    onDismiss: fn(),
    title: "Your private workspace",
    type: "tip",
  },
  component: AgentNotice,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Agent Notice",
} satisfies Meta<typeof AgentNotice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Arrival: Story = { args: { arriving: true } };

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[280px]">
        <Story />
      </div>
    ),
  ],
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[280px] flex-col gap-4">
      <AgentNotice {...args} />
      <AgentNotice {...args} title="Your draft is ready" type="notification" />
    </div>
  ),
};
