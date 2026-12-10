import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivityItemLoading } from "./ActivityItemLoading";

const meta = {
  args: {
    label: "Loading activity",
  },
  component: ActivityItemLoading,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Activity Item Loading",
} satisfies Meta<typeof ActivityItemLoading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const List: Story = {
  render: (args) => (
    <div className="flex w-[328px] flex-col gap-(--spacing-xs)">
      <ActivityItemLoading {...args} />
      <ActivityItemLoading {...args} />
      <ActivityItemLoading {...args} />
    </div>
  ),
};
