import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  title: "UI/Navigation/Navigation Menu/Menu Items",
} satisfies Meta<typeof MenuItems>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = { args: { layout: "vertical" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Horizontal",
          <MenuItems key="horizontal" {...args} aria-label="Horizontal portfolio sections" />,
        ],
        [
          "Vertical",
          <MenuItems
            key="vertical"
            {...args}
            aria-label="Vertical portfolio sections"
            layout="vertical"
          />,
        ],
      ]}
      wide
    />
  ),
};
