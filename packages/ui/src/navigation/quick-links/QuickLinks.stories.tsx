import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, Briefcase, CreditCard, LayoutGrid } from "lucide-react";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { QuickLinkItem } from "./QuickLinkItem";
import { QuickLinks } from "./QuickLinks";

const meta = {
  args: { "aria-label": "Quick links", layout: "row" },
  argTypes: { layout: { control: "inline-radio", options: ["row", "grid", "column"] } },
  component: QuickLinks,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Navigation/Quick Links",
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
  play: async ({ canvas }) => {
    const group = canvas.getByRole("navigation", { name: "Quick links" });
    await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(4);
    for (const link of links) await expect(link.offsetHeight).toBeGreaterThanOrEqual(44);
  },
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Row",
          <QuickLinks
            key="row"
            {...args}
            aria-label="Quick links row"
            className="max-w-full"
            layout="row"
            style={{ width: 1312 }}
          >
            {items}
          </QuickLinks>,
        ],
        [
          "Grid",
          <QuickLinks
            key="grid"
            {...args}
            aria-label="Quick links grid"
            className="max-w-full"
            layout="grid"
            style={{ width: 704 }}
          >
            {items}
          </QuickLinks>,
        ],
        [
          "Column",
          <QuickLinks
            key="column"
            {...args}
            aria-label="Quick links column"
            className="max-w-full"
            layout="column"
            style={{ width: 343 }}
          >
            {items}
          </QuickLinks>,
        ],
      ]}
      wide
    />
  ),
};
