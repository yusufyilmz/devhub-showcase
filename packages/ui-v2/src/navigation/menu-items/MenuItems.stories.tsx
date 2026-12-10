import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenuItems } from "./MenuItems";

const meta = {
  args: {
    "aria-label": "Portfolio sections",
    items: [
      { active: true, href: "#about", label: "About" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#skills", label: "Skills" },
      { href: "#education", label: "Education" },
      { href: "#testimonials", label: "Testimonials" },
    ],
    layout: "horizontal",
  },
  component: MenuItems,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Menu Items",
} satisfies Meta<typeof MenuItems>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = { args: { layout: "vertical" } };
