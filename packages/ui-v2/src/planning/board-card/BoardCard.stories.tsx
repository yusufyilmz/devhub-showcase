import type { Meta, StoryObj } from "@storybook/react-vite";

import { BoardCard } from "./BoardCard";

const meta = {
  args: {
    meta: "Due Friday · 2 comments",
    state: "default",
    title: "Confirm Friday booking",
  },
  component: BoardCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Board Card",
} satisfies Meta<typeof BoardCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--spacing-md)">
      <p className="text-xs text-muted-foreground">Default</p>
      <BoardCard {...args} state="default" />
      <p className="text-xs text-muted-foreground">Focused</p>
      <BoardCard {...args} state="focused" />
      <p className="text-xs text-muted-foreground">Moving</p>
      <BoardCard {...args} state="moving" />
    </div>
  ),
};
