import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, Briefcase, CreditCard, LayoutGrid } from "lucide-react";
import { expect } from "storybook/test";

import { QuickLinkItem, QuickLinks } from "./QuickLinks";

const meta = {
  args: { "aria-label": "Quick links" },
  component: QuickLinks,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-5803",
    },
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "UI Old/Navigation/Quick Links",
} satisfies Meta<typeof QuickLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

const destinations = [
  { description: "Drafts and published", href: "/sites", Icon: LayoutGrid, title: "All sites" },
  { description: "Premium · renews 4 Jan", href: "/billing", Icon: CreditCard, title: "Billing" },
  { description: "Saved roles", href: "/roles", Icon: Briefcase, title: "Job Hunter" },
  { description: "Today's plan", href: "/fitness", Icon: Activity, title: "MyFitness" },
];

function linksStory(width: number, layout: "row" | "grid" | "column", translated = false): Story {
  return {
    args: { layout },
    render: (args) => (
      <QuickLinks {...args} className="max-w-full" style={{ width }}>
        {destinations.map(({ Icon, description, href, title }) => (
          <QuickLinkItem
            description={
              translated ? "Taslaklar ve yayımlanmış sayfalar için ayarları görüntüle" : description
            }
            href={href}
            icon={<Icon />}
            key={href}
            title={translated && title === "All sites" ? "Tüm siteler" : title}
          />
        ))}
      </QuickLinks>
    ),
  };
}

export const Row: Story = { ...linksStory(1312, "row"), globals: { mode: "dark" } };
export const Grid: Story = linksStory(704, "grid");
export const Column: Story = { ...linksStory(343, "column", true), globals: { mode: "dark" } };

export const ItemStates: Story = {
  play: async ({ canvas, userEvent }) => {
    const sites = canvas.getByRole("link", { name: /All sites/ });
    const billing = canvas.getByRole("link", { name: /Billing/ });
    await expect(billing).toHaveAttribute("aria-disabled", "true");
    await expect(billing).not.toHaveAttribute("href");
    await userEvent.tab();
    await expect(sites).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "MyFitness" })).toHaveFocus();
  },
  render: () => (
    <div className="grid w-[312px] max-w-full gap-2 p-2">
      <QuickLinkItem
        badge="New"
        description="Drafts and published"
        href="#sites"
        icon={<LayoutGrid />}
        title="All sites"
      />
      <QuickLinkItem
        description="Available after setup"
        disabled
        icon={<CreditCard />}
        title="Billing"
      />
      <QuickLinkItem href="#fitness" showIndicator={false} title="MyFitness" />
      <div id="sites">Site settings</div>
    </div>
  ),
};
