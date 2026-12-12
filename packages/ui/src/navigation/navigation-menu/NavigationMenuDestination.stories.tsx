import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { NavigationMenu } from "./NavigationMenu";
import { NavigationMenuDestination } from "./NavigationMenuDestination";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const meta = {
  args: {
    description: "Start with a complete page.",
    href: "#templates",
    presentation: "prominent",
    title: "Templates",
  },
  component: NavigationMenuDestination,
  render: (args) => (
    <NavigationMenu aria-label="Main" defaultValue="open" viewport={false}>
      <NavigationMenuNavbarItem label="Explore" value="open">
        <NavigationMenuPanel className="w-80">
          <NavigationMenuDestination {...args} />
        </NavigationMenuPanel>
      </NavigationMenuNavbarItem>
    </NavigationMenu>
  ),
  tags: ["autodocs"],
  title: "UI/Navigation/Navigation Menu/Navigation Menu Destination",
} satisfies Meta<typeof NavigationMenuDestination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Prominent: Story = {};

export const Quiet: Story = { args: { presentation: "quiet" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <NavigationMenuPrimitive.Root aria-label="Destination examples">
      <VariantGallery
        variants={[
          [
            "Prominent",
            <NavigationMenuDestination key="prominent" {...args} presentation="prominent" />,
          ],
          ["Quiet", <NavigationMenuDestination key="quiet" {...args} presentation="quiet" />],
        ]}
        wide
      />
    </NavigationMenuPrimitive.Root>
  ),
};
