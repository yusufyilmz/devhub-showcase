import type { Meta, StoryObj } from "@storybook/react-vite";
import { Globe } from "lucide-react";

import { QuickLinkItem } from "./QuickLinkItem";

const meta = {
  args: { description: "Drafts and published", href: "#", title: "All sites" },
  component: QuickLinkItem,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Quick Link Item",
} satisfies Meta<typeof QuickLinkItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: <Globe /> } };

export const WithBadge: Story = {
  args: { badge: <span className="text-xs text-primary">New</span>, icon: <Globe /> },
};

export const Disabled: Story = { args: { disabled: true, href: undefined } };
