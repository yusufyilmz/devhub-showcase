import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { BoardCard } from "../board-card";
import { BoardColumn } from "./BoardColumn";

const meta = {
  args: {
    onAddCard: fn(),
    state: "filled",
    title: "Doing",
  },
  component: BoardColumn,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Board Column",
} satisfies Meta<typeof BoardColumn>;

export default meta;
type Story = StoryObj<typeof meta>;

const cards = (
  <>
    <BoardCard meta="Due Friday · 2 comments" title="Confirm Friday booking" />
    <BoardCard meta="Due Monday" title="Send venue brief" />
  </>
);

export const Default: Story = {
  args: { children: cards },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex items-start gap-(--spacing-md)">
      <BoardColumn {...args} state="filled">
        {cards}
      </BoardColumn>
      <BoardColumn {...args} state="empty" />
      <BoardColumn {...args} state="loading" />
    </div>
  ),
};
