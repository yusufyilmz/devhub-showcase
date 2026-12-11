import type { Meta, StoryObj } from "@storybook/react-vite";
import { LifeBuoy, Settings2 } from "lucide-react";

import { NavSecondary } from "./NavSecondary";

const meta = {
  args: {
    items: [
      { active: true, href: "#settings", icon: <Settings2 />, title: "Settings" },
      { href: "#support", icon: <LifeBuoy />, title: "Support" },
    ],
  },
  component: NavSecondary,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Nav Secondary",
} satisfies Meta<typeof NavSecondary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
