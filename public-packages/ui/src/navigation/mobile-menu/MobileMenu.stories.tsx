import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { MenuItems } from "../navigation-menu";
import { MobileMenu, type MobileMenuProps } from "./MobileMenu";

const items = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#testimonials", label: "Testimonials" },
];

const meta = {
  args: {
    children: null,
    footer: (
      <Button variant="outline">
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
  render: (args) => <MobileMenuExample {...args} />,
  tags: ["autodocs"],
  title: "UI/Navigation/Mobile Menu",
} satisfies Meta<typeof MobileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StartAligned: Story = {
  args: { align: "start" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    await waitFor(async () =>
      expect(screen.getByRole("dialog")).toHaveAttribute("data-align", "start"),
    );
    await userEvent.keyboard("{Escape}");
  },
};

export const Closed: Story = {};

export const Open: Story = { args: { open: true } };

export const DarkStatic: Story = {
  args: { open: true },
  decorators: [
    (Story) => (
      <ThemeScopeProvider
        appearance={{ transition: "none" }}
        className="w-full max-w-[375px] p-md"
        mode="dark"
      >
        <Story />
      </ThemeScopeProvider>
    ),
  ],
};

export const CloseAndRestoreFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    await waitFor(async () => expect(screen.getByRole("dialog", { name: "Menu" })).toBeVisible());
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    const list = screen.getByRole("navigation", { name: "Portfolio sections" });
    const footer = screen.getByRole("button", { name: "Create CV" });
    const gap = footer.getBoundingClientRect().top - list.getBoundingClientRect().bottom;
    await expect(gap).toBeCloseTo(Number.parseFloat(getComputedStyle(dialog).rowGap), 0);
    await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(screen.queryByRole("dialog", { name: "Menu" })).toBeNull();
  },
};

function MobileMenuExample(args: MobileMenuProps) {
  const [open, setOpen] = useState(args.open);
  return (
    <MobileMenu {...args} onOpenChange={setOpen} open={open}>
      <MenuItems
        aria-label="Portfolio sections"
        className="[&_a]:justify-center"
        items={items}
        layout="vertical"
      />
    </MobileMenu>
  );
}

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Menu with footer action",
          <MobileMenuExample key="menu-with-footer-action" {...args} label="Open portfolio menu" />,
        ],
        [
          "Menu without footer action",
          <MobileMenuExample
            key="menu-without-footer-action"
            {...args}
            footer={null}
            label="Open sections menu"
          />,
        ],
        [
          "Dark menu",
          <ThemeScopeProvider
            appearance={{ transition: "none" }}
            className="rounded-lg bg-background p-md"
            key="dark-menu"
            mode="dark"
          >
            <MobileMenuExample {...args} label="Open dark portfolio menu" />
          </ThemeScopeProvider>,
        ],
      ]}
    />
  ),
};
