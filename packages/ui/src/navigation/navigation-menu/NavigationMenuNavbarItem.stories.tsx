import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { NavigationMenu } from "./NavigationMenu";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const meta = {
  args: { label: "Explore", showChevron: false, value: "explore" },
  component: NavigationMenuNavbarItem,
  render: (args) => (
    <NavigationMenu aria-label="Main">
      <NavigationMenuNavbarItem {...args} />
    </NavigationMenu>
  ),
  tags: ["autodocs"],
  title: "UI/Navigation/Navigation Menu/Navigation Menu Navbar Item",
} satisfies Meta<typeof NavigationMenuNavbarItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { active: true } };

export const WithChevron: Story = { args: { showChevron: true } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Default",
          <NavigationMenu aria-label="Default navigation item" key="default">
            <NavigationMenuNavbarItem {...args} value="default" />
          </NavigationMenu>,
        ],
        [
          "Active",
          <NavigationMenu aria-label="Active navigation item" key="active">
            <NavigationMenuNavbarItem {...args} active value="active" />
          </NavigationMenu>,
        ],
        [
          "With chevron",
          <NavigationMenu aria-label="Navigation item with chevron" key="with-chevron">
            <NavigationMenuNavbarItem {...args} showChevron value="chevron">
              <NavigationMenuPanel>Explore the UI library.</NavigationMenuPanel>
            </NavigationMenuNavbarItem>
          </NavigationMenu>,
        ],
      ]}
    />
  ),
};
