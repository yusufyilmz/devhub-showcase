import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { BoardCardComments } from "./BoardCardComments";

const meta = {
  args: {
    count: 2,
    latestComment: "Table for six confirmed.",
    onAddComment: fn(),
    onReply: fn(),
    onRetry: fn(),
    state: "ready",
  },
  component: BoardCardComments,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Board Card Comments",
} satisfies Meta<typeof BoardCardComments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--spacing-md)">
      <p className="text-xs text-muted-foreground">Loading</p>
      <BoardCardComments {...args} state="loading" />
      <p className="text-xs text-muted-foreground">Empty</p>
      <BoardCardComments {...args} state="empty" />
      <p className="text-xs text-muted-foreground">Error</p>
      <BoardCardComments {...args} state="error" />
      <p className="text-xs text-muted-foreground">Ready</p>
      <BoardCardComments {...args} state="ready" />
    </div>
  ),
};
