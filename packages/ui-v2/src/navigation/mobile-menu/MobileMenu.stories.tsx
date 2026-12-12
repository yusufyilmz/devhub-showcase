import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { Button } from "../../actions/button";
import { ThemeScope } from "../../theme/theme-scope";
import { MenuItems } from "../menu-items";
import { MobileMenu } from "./MobileMenu";

const meta = {
  args: {
    children: null,
    footer: (
      <Button size="sm" variant="outline">
        Create CV <ArrowUpRight aria-hidden="true" />
      </Button>
    ),
    label: "Open menu",
    onOpenChange: () => {},
    open: false,
    title: "Menu",
  },
  component: MobileMenu,
  parameters: { layout: "padded" },
  render: (args) => {
    const [open, setOpen] = useState(args.open);
    return (
      <MobileMenu {...args} onOpenChange={setOpen} open={open}>
        <MenuItems
          aria-label="Portfolio sections"
          className="[&_a]:justify-center"
          items={[
            { active: true, href: "#about", label: "About" },
            { href: "#experience", label: "Experience" },
            { href: "#projects", label: "Projects" },
            { href: "#skills", label: "Skills" },
            { href: "#education", label: "Education" },
            { href: "#testimonials", label: "Testimonials" },
          ]}
          layout="vertical"
        />
      </MobileMenu>
    );
  },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Mobile Menu",
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = { args: { open: true } };

export const DarkStatic: Story = {
  args: { open: true },
  decorators: [
    (Story) => (
      <ThemeScope
        appearance={{ transition: "none" }}
        className="w-full max-w-[375px] p-md"
        mode="dark"
      >
        <Story />
      </ThemeScope>
    ),
  ],
};

export const CloseAndRestoreFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    await waitFor(async () => expect(screen.getByRole("dialog", { name: "Menu" })).toBeVisible());
    await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(screen.queryByRole("dialog", { name: "Menu" })).toBeNull();
  },
};
