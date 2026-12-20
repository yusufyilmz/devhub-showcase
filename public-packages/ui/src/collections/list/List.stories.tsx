import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { List } from "./List";
import { ListItem } from "./ListItem";

const listStory = {
  args: {
    children: [
      <ListItem key="1">Add project details</ListItem>,
      <ListItem key="2">Review your changes</ListItem>,
      <ListItem key="3">Publish when ready</ListItem>,
    ],
    listStyle: "disc",
  },
} satisfies Meta<typeof List>;

const meta = {
  component: List,
  parameters: { layout: "padded" },
  subcomponents: { ListItem },
  title: "UI/Collections/List",
} satisfies Meta<typeof List>;

export default meta;

type ListStory = StoryObj<typeof listStory & { component: typeof List }>;

export const Default: ListStory = {
  ...listStory,
};

export const Divided: ListStory = {
  ...listStory,
  args: { ...listStory.args, divider: true, noBorder: false },
};

export const Compact: ListStory = {
  ...listStory,
  args: { ...listStory.args, density: "compact" },
};

export const Decimal: ListStory = {
  ...listStory,
  args: { ...listStory.args, listStyle: "decimal" },
};

export const Clickable: ListStory = {
  ...listStory,
  args: {
    ...listStory.args,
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

export const AllVariants: ListStory = {
  ...listStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Disc", <List key="disc" {...listStory.args} />],
        ["Circle", <List key="circle" {...listStory.args} listStyle="circle" />],
        ["Square", <List key="square" {...listStory.args} listStyle="square" />],
        ["Decimal", <List key="decimal" {...listStory.args} listStyle="decimal" />],
        ["No marker", <List key="no-marker" {...listStory.args} listStyle="none" />],
        ["Compact", <List key="compact" {...listStory.args} density="compact" />],
        [
          "Framed and divided",
          <List key="framed-and-divided" {...listStory.args} divider noBorder={false} />,
        ],
        ["Clickable items", <List key="clickable-items" {...listStory.args} {...Clickable.args} />],
      ]}
    />
  ),
};

const listItemStory = {
  args: { children: "Add project details" },
  render: (args) => (
    <List>
      <ListItem {...args} />
    </List>
  ),
} satisfies Meta<typeof ListItem>;

type ListItemStory = StoryObj<typeof listItemStory & { component: typeof ListItem }>;

export const ListItemDefault: ListItemStory = {
  ...listItemStory,
};

export const ListItemClickable: ListItemStory = {
  ...listItemStory,
  args: { ...listItemStory.args, children: "Open project brief", onClick: () => undefined },
};

export const ListItemAllVariants: ListItemStory = {
  ...listItemStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "Text",
          <List key="text">
            <ListItem {...listItemStory.args} />
          </List>,
        ],
        [
          "Clickable",
          <List key="clickable">
            <ListItem {...listItemStory.args} {...ListItemClickable.args} />
          </List>,
        ],
        [
          "Without marker",
          <List key="without-marker" listStyle="none">
            <ListItem {...listItemStory.args} />
          </List>,
        ],
      ]}
    />
  ),
};
