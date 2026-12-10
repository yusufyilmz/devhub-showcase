import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuickLinkItem } from "../quick-link-item";
import { QuickLinks } from "./QuickLinks";

const meta = {
  args: { "aria-label": "Quick links", layout: "grid" },
  component: QuickLinks,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Quick Links",
} satisfies Meta<typeof QuickLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = (
  <>
    <QuickLinkItem description="Drafts and published" href="#" title="All sites" />
    <QuickLinkItem description="Renews 4 Jan" href="#" title="Billing" />
    <QuickLinkItem description="Saved roles" href="#" title="Job Hunter" />
  </>
);

export const Grid: Story = { args: { children: items } };

export const Column: Story = { args: { children: items, layout: "column" } };
