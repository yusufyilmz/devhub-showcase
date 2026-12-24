import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paper } from "../../../layout/paper";
import { CollectionGrid } from "./CollectionGrid";

const items = ["Case study", "Process", "Publication", "Talk", "Prototype", "Archive"];

const cards = items.map((item) => (
  <Paper key={item} title={item}>
    <p className="m-0 text-sm text-muted-foreground">Fictional summary for {item.toLowerCase()}.</p>
  </Paper>
));

const meta = {
  args: { children: cards, columns: 3 },
  component: CollectionGrid,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Collection Grid",
} satisfies Meta<typeof CollectionGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {([1, 2, 3, 4] as const).map((columns) => (
        <div className="flex flex-col gap-xs" key={columns}>
          <span className="text-xs text-muted-foreground">{columns} columns</span>
          <CollectionGrid columns={columns}>{cards.slice(0, columns * 2)}</CollectionGrid>
        </div>
      ))}
    </div>
  ),
};
