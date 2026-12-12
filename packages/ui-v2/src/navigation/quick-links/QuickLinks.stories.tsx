import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, Briefcase, CreditCard, LayoutGrid } from "lucide-react";

import { QuickLinkItem } from "../quick-link-item";
import { QuickLinks } from "./QuickLinks";

const meta = {
  args: { "aria-label": "Quick links", layout: "row" },
  argTypes: { layout: { control: "inline-radio", options: ["row", "grid", "column"] } },
  component: QuickLinks,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Quick Links",
} satisfies Meta<typeof QuickLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

const destinations = [
  { description: "Drafts and published", href: "#sites", Icon: LayoutGrid, title: "All sites" },
  { description: "Premium · renews 4 Jan", href: "#billing", Icon: CreditCard, title: "Billing" },
  { description: "Saved roles", href: "#roles", Icon: Briefcase, title: "Job Hunter" },
  { description: "Today's plan", href: "#fitness", Icon: Activity, title: "MyFitness" },
];

const items = destinations.map(({ Icon, description, href, title }) => (
  <QuickLinkItem description={description} href={href} icon={<Icon />} key={href} title={title} />
));

/** Four across when the container is wide, two across when medium, one when narrow. */
export const Row: Story = {
  render: (args) => (
    <QuickLinks {...args} className="max-w-full" style={{ width: 1312 }}>
      {items}
    </QuickLinks>
  ),
};

export const Grid: Story = {
  args: { layout: "grid" },
  render: (args) => (
    <QuickLinks {...args} className="max-w-full" style={{ width: 704 }}>
      {items}
    </QuickLinks>
  ),
};

export const Column: Story = {
  args: { layout: "column" },
  render: (args) => (
    <QuickLinks {...args} className="max-w-full" style={{ width: 343 }}>
      {items}
    </QuickLinks>
  ),
};
