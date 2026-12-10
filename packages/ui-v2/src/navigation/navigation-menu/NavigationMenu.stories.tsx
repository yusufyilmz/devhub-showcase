import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuDestination } from "../navigation-menu-destination";
import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenu } from "./NavigationMenu";

const meta = {
  args: { "aria-label": "Main", viewport: true },
  component: NavigationMenu,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/NavigationMenu",
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuNavbarItem label="Overview" value="overview" />
      <NavigationMenuNavbarItem label="Explore" showChevron value="explore">
        <NavigationMenuPanel>
          <NavigationMenuDestination
            description="Start with a complete page."
            href="#templates"
            title="Templates"
          />
          <NavigationMenuDestination
            description="Re-usable sections for any page."
            href="#sections"
            presentation="quiet"
            title="Sections"
          />
        </NavigationMenuPanel>
      </NavigationMenuNavbarItem>
      <NavigationMenuNavbarItem active label="Docs" value="docs" />
    </NavigationMenu>
  ),
};

export const InlinePanels: Story = {
  args: { viewport: false },
  render: Default.render,
};
