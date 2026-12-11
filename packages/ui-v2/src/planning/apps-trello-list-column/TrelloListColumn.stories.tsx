import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrelloCard } from "../apps-trello-card";
import { TrelloListColumn } from "./TrelloListColumn";

const meta = {
  args: {
    count: 3,
    title: "Backlog",
  },
  component: TrelloListColumn,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Apps Trello List Column/Trello List Column",
} satisfies Meta<typeof TrelloListColumn>;

export default meta;
type Story = StoryObj<typeof meta>;

const cards = (
  <>
    <TrelloCard description="Source and status" title="Add calendar filters" />
    <TrelloCard description="Team and timezone" title="Show availability windows" />
    <TrelloCard showDescription={false} title="Review onboarding copy" />
  </>
);

export const Default: Story = {
  args: { children: cards },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex items-start gap-(--spacing-md)">
      <TrelloListColumn {...args}>{cards}</TrelloListColumn>
      <TrelloListColumn title="Done">
        <TrelloCard title="Publish profile page" />
      </TrelloListColumn>
    </div>
  ),
};
