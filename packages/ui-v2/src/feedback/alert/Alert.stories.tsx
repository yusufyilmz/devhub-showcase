import type { Meta, StoryObj } from "@storybook/react-vite";

import { Alert } from "./Alert";

const meta = {
  args: {
    description: "Review your latest changes.",
    showDescription: true,
    title: "Draft update",
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: ["default", "destructive"] },
  },
  component: Alert,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Alert",
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Destructive: Story = {
  args: { description: "Try again in a moment.", title: "Save failed", variant: "destructive" },
};

export const TitleOnly: Story = {
  args: { description: undefined, showDescription: false },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-[min(90vw,42rem)] gap-lg sm:grid-cols-2">
      <Alert {...args} variant="default" />
      <Alert {...args} variant="destructive" />
    </div>
  ),
};
