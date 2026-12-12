import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookOpen, Bot, LayoutDashboard, Settings2 } from "lucide-react";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { NavMain } from "./NavMain";
import { Sidebar } from "./Sidebar";

const meta = {
  args: {
    items: [
      {
        icon: <LayoutDashboard />,
        items: [
          { href: "#history", title: "History" },
          { href: "#starred", title: "Starred" },
        ],
        title: "Playground",
      },
      { href: "#models", icon: <Bot />, title: "Models" },
      { href: "#docs", icon: <BookOpen />, title: "Documentation" },
      { active: true, href: "#settings", icon: <Settings2 />, title: "Settings" },
    ],
    label: "Platform",
  },
  component: NavMain,
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar/Nav Main",
} satisfies Meta<typeof NavMain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const itemsWithActiveChild = meta.args.items.map((item) => ({
  ...item,
  active: false,
  items: item.items?.map((link) => ({ ...link, active: link.title === "History" })),
}));

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Collapsed group", <NavMain key="collapsed-group" {...args} label="Platform" />],
        [
          "Active sub-link",
          <NavMain
            key="active-sub-link"
            {...args}
            items={itemsWithActiveChild}
            label="Workspace shortcuts"
          />,
        ],
        [
          "Icon rail",
          <Sidebar
            aria-label="Platform icon rail"
            className="min-h-48"
            key="icon-rail"
            state="icon"
          >
            <NavMain {...args} label="Platform shortcuts" />
          </Sidebar>,
        ],
      ]}
    />
  ),
};
