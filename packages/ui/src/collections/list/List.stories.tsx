import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ListItem } from "../list-item";
import { List } from "./List";

const meta = {
  args: {
    children: [
      <ListItem key="1">Add project details</ListItem>,
      <ListItem key="2">Review your changes</ListItem>,
      <ListItem key="3">Publish when ready</ListItem>,
    ],
    listStyle: "disc",
  },
  component: List,
  parameters: { layout: "padded" },
  title: "UI/Collections/List",
} satisfies Meta<typeof List>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Divided: Story = {
  args: { divider: true, noBorder: false },
};

export const Compact: Story = {
  args: { density: "compact" },
};

export const Decimal: Story = {
  args: { listStyle: "decimal" },
};

export const Clickable: Story = {
  args: {
    children: [
      <ListItem key="1" onClick={() => undefined}>
        Open project brief
      </ListItem>,
      <ListItem key="2" onClick={() => undefined}>
        Open invoice
      </ListItem>,
    ],
  },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Disc", <List key="disc" {...meta.args} />],
        ["Circle", <List key="circle" {...meta.args} listStyle="circle" />],
        ["Square", <List key="square" {...meta.args} listStyle="square" />],
        ["Decimal", <List key="decimal" {...meta.args} listStyle="decimal" />],
        ["No marker", <List key="no-marker" {...meta.args} listStyle="none" />],
        ["Compact", <List key="compact" {...meta.args} density="compact" />],
        [
          "Framed and divided",
          <List key="framed-and-divided" {...meta.args} divider noBorder={false} />,
        ],
        ["Clickable items", <List key="clickable-items" {...meta.args} {...Clickable.args} />],
      ]}
    />
  ),
};
