import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  title: "UI/Collections/List Item",
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Clickable: Story = {
  args: { children: "Open project brief", onClick: () => undefined },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Text",
          <List key="text">
            <ListItem {...meta.args} />
          </List>,
        ],
        [
          "Clickable",
          <List key="clickable">
            <ListItem {...meta.args} {...Clickable.args} />
          </List>,
        ],
        [
          "Without marker",
          <List key="without-marker" listStyle="none">
            <ListItem {...meta.args} />
          </List>,
        ],
      ]}
    />
  ),
};
