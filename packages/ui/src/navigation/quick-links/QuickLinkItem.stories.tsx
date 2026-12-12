import type { Meta, StoryObj } from "@storybook/react-vite";
import { Globe } from "lucide-react";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { QuickLinkItem } from "./QuickLinkItem";

const meta = {
  args: { description: "Drafts and published", href: "#", title: "All sites" },
  component: QuickLinkItem,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Quick Links/Quick Link Item",
} satisfies Meta<typeof QuickLinkItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: <Globe /> } };

export const WithBadge: Story = {
  args: { badge: <span className="text-xs text-primary">New</span>, icon: <Globe /> },
};

export const Disabled: Story = { args: { disabled: true, href: undefined } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Default", <QuickLinkItem key="default" {...args} icon={<Globe />} />],
        [
          "With badge",
          <QuickLinkItem
            key="with-badge"
            {...args}
            badge={<span className="text-xs text-primary">New</span>}
            icon={<Globe />}
          />,
        ],
        [
          "Without indicator",
          <QuickLinkItem key="without-indicator" {...args} icon={<Globe />} indicator={null} />,
        ],
        ["Disabled", <QuickLinkItem key="disabled" {...args} disabled href={undefined} />],
      ]}
    />
  ),
};
