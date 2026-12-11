import type { Meta, StoryObj } from "@storybook/react-vite";
import { BookOpen, Bot, LayoutDashboard, Settings2 } from "lucide-react";

import { NavMain } from "./NavMain";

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
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Nav Main",
} satisfies Meta<typeof NavMain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
