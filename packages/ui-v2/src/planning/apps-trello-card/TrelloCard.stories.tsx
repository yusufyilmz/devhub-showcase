import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrelloCard } from "./TrelloCard";

const meta = {
  args: {
    description: "Source and status",
    showDescription: true,
    title: "Add calendar filters",
  },
  component: TrelloCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Apps Trello Card/Trello Card",
} satisfies Meta<typeof TrelloCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[230px]">
        <Story />
      </div>
    ),
  ],
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[230px] flex-col gap-(--spacing-md)">
      <p className="text-xs text-muted-foreground">With description</p>
      <TrelloCard {...args} />
      <p className="text-xs text-muted-foreground">Title only</p>
      <TrelloCard {...args} showDescription={false} />
    </div>
  ),
};
