import type { Meta, StoryObj } from "@storybook/react-vite";

import { Card } from "../card";
import { CardGroup } from "./CardGroup";

const items = [
  <Card description="Last 30 days" key="a" title="Visitors">
    1,240
  </Card>,
  <Card description="Sent this month" key="b" title="Messages">
    86
  </Card>,
  <Card description="Open this week" key="c" title="Bookings">
    12
  </Card>,
  <Card description="Across all pages" key="d" title="Ratings">
    4.8
  </Card>,
];

const meta = {
  args: { children: items, group: "metrics" },
  component: CardGroup,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/CardGroup",
} satisfies Meta<typeof CardGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Metrics: Story = {};
export const Focus: Story = { args: { group: "focus" } };
export const Expandable: Story = { args: { group: "expandable" } };
export const ExpandableOpen: Story = { args: { defaultOpen: true, group: "expandable" } };
