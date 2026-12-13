import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { KanbanBoardSection } from "./KanbanBoardSection";

const addCard = fn();
const meta = {
  args: {
    columns: [
      {
        cards: [{ id: "intro", meta: "Due Thursday", title: "Draft the proposal" }],
        id: "todo",
        title: "To do",
      },
      {
        cards: [
          { id: "review", meta: "Two comments", state: "focused", title: "Review the prototype" },
        ],
        id: "active",
        title: "In progress",
      },
      { cards: [], id: "done", onAddCard: addCard, title: "Done" },
    ],
    title: "Studio board",
  },
  component: KanbanBoardSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-kanban-board",
  tags: ["autodocs"],
} satisfies Meta<typeof KanbanBoardSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Board: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { name: "In progress" })).toBeVisible();
    await expect(canvas.getByText("No cards yet")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
    await expect(addCard).toHaveBeenCalledOnce();
  },
};

export const LoadingColumns: Story = {
  args: {
    columns: [
      { id: "todo", loading: true, title: "To do" },
      { id: "done", loading: true, title: "Done" },
    ],
  },
};
