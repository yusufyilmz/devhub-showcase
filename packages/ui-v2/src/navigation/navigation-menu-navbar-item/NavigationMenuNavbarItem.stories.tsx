import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenu } from "../navigation-menu";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";

const meta = {
  args: { label: "Explore", showChevron: false, value: "explore" },
  component: NavigationMenuNavbarItem,
  decorators: [
    (Story) => (
      <NavigationMenu aria-label="Main">
        <Story />
      </NavigationMenu>
    ),
  ],
  tags: ["autodocs"],
  title: "UI V2/Navigation/Navigation Menu Navbar Item",
} satisfies Meta<typeof NavigationMenuNavbarItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { active: true } };

export const WithChevron: Story = { args: { showChevron: true } };
