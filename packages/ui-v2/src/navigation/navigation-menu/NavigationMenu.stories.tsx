import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { NavigationMenuDestination } from "../navigation-menu-destination";
import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenu } from "./NavigationMenu";

const meta = {
  args: { "aria-label": "Main", viewport: true },
  component: NavigationMenu,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Navigation Menu",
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

export const OpenPanel: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Explore" }));
    // The panel fades in, so it reads as hidden for the first frame.
    await waitFor(() => expect(canvas.getByRole("link", { name: /Templates/ })).toBeVisible());
  },
  render: Default.render,
};

export const InlinePanels: Story = {
  args: { viewport: false },
  render: Default.render,
};
