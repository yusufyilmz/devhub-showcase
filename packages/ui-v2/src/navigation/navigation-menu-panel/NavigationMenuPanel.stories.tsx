import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { NavigationMenuDestination } from "../navigation-menu-destination";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const meta = {
  component: NavigationMenuPanel,
  decorators: [
    (Story) => (
      <NavigationMenuPrimitive.Root>
        <NavigationMenuPrimitive.List>
          <NavigationMenuPrimitive.Item>
            <Story />
          </NavigationMenuPrimitive.Item>
        </NavigationMenuPrimitive.List>
      </NavigationMenuPrimitive.Root>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Navigation Menu Panel",
} satisfies Meta<typeof NavigationMenuPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeColumns: Story = {
  render: (args) => (
    <NavigationMenuPanel {...args}>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">Destinations</p>
        <NavigationMenuDestination
          description="Start with a complete page."
          href="#templates"
          title="Templates"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">Resources</p>
        <NavigationMenuDestination
          description="Read the guides."
          href="#guides"
          presentation="quiet"
          title="Guides"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-muted-foreground">Featured</p>
        <p className="text-sm text-foreground">Sample content for the featured column.</p>
      </div>
    </NavigationMenuPanel>
  ),
};
