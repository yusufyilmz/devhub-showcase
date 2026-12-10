import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconButton } from "../../actions/icon-button";
import { MenuItems } from "../menu-items";
import { MobileMenu } from "../mobile-menu";
import { Navbar } from "./Navbar";

const sections = [
  { active: true, href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
];

const brand = <span className="text-sm font-semibold text-foreground">Portfolio</span>;
const actions = (
  <IconButton aria-label="Switch theme" variant="ghost">
    ◐
  </IconButton>
);

const meta = {
  args: {
    actions,
    brand,
    viewport: "desktop",
  },
  component: Navbar,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/Navbar",
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const menu = <MenuItems aria-label="Portfolio sections" items={sections} />;
const mobileMenu = (
  <MobileMenu label="Open menu" onOpenChange={() => {}} open={false} title="Sections">
    <MenuItems aria-label="Portfolio sections" items={sections} layout="vertical" />
  </MobileMenu>
);

export const Desktop: Story = {
  args: { children: menu },
};

export const Tablet: Story = {
  args: { children: menu, mobileMenu, viewport: "tablet" },
};

export const Mobile: Story = {
  args: { mobileMenu, viewport: "mobile" },
};
