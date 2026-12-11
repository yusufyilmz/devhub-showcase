import type { Meta, StoryObj } from "@storybook/react-vite";

import { List } from "../list";
import { ListItem } from "./ListItem";

const meta = {
  args: { children: "Add project details" },
  component: ListItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <List>
      <ListItem {...args} />
    </List>
  ),
  title: "UI V2/Displays/List Item",
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Clickable: Story = {
  args: { children: "Open project brief", onClick: () => undefined },
};
