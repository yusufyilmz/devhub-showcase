import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { MenuItems } from "../menu-items";
import { MobileMenu } from "./MobileMenu";

const meta = {
  args: {
    children: null,
    footer: <Button size="sm">Create CV</Button>,
    label: "Open menu",
    onOpenChange: () => {},
    open: false,
    title: "Sections",
  },
  component: MobileMenu,
  parameters: { layout: "padded" },
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    return (
      <MobileMenu {...args} onOpenChange={setOpen} open={open}>
        <MenuItems
          aria-label="Portfolio sections"
          items={[
            { active: true, href: "#about", label: "About" },
            { href: "#experience", label: "Experience" },
            { href: "#projects", label: "Projects" },
          ]}
          layout="vertical"
        />
      </MobileMenu>
    );
  },
  tags: ["autodocs"],
  title: "UI v2/Navigation/MobileMenu",
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = { args: { open: true } };
