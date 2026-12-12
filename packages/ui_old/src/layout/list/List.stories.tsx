import type { Meta, StoryObj } from "@storybook/react-vite";

import { List } from "./List";
import { ListItem } from "./ListItem";

function Example({ width = 560, compact = false }: { width?: number; compact?: boolean }) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <List density={compact ? "compact" : undefined} divider={!compact}>
        <ListItem>Introduction</ListItem>
        <ListItem>Selected work</ListItem>
        <ListItem>Contact</ListItem>
      </List>
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Layout/List",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: { compact: true } };
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };
