import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenu } from "../navigation-menu";
import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenuDestination } from "./NavigationMenuDestination";

const meta = {
  args: {
    description: "Start with a complete page.",
    href: "#templates",
    presentation: "prominent",
    title: "Templates",
  },
  component: NavigationMenuDestination,
  decorators: [
    (Story) => (
      <NavigationMenu aria-label="Main" defaultValue="open" viewport={false}>
        <NavigationMenuNavbarItem label="Explore" value="open">
          <NavigationMenuPanel className="w-80">
            <Story />
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>
    ),
  ],
  tags: ["autodocs"],
  title: "UI V2/Navigation/Navigation Menu Destination",
} satisfies Meta<typeof NavigationMenuDestination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Prominent: Story = {};

export const Quiet: Story = { args: { presentation: "quiet" } };
