import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { NavigationMenuDestination } from "./NavigationMenuDestination";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const meta = {
  component: NavigationMenuPanel,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Navigation Menu/Navigation Menu Panel",
} satisfies Meta<typeof NavigationMenuPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

const destinations = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Destinations</p>
    <NavigationMenuDestination
      description="Start with a complete page."
      href="#templates"
      title="Templates"
    />
  </div>
);

const resources = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Resources</p>
    <NavigationMenuDestination
      description="Read the guides."
      href="#guides"
      presentation="quiet"
      title="Guides"
    />
  </div>
);

const featured = (
  <div className="flex flex-col gap-s">
    <p className="text-xs font-medium text-muted-foreground">Featured</p>
    <p className="text-sm text-foreground">Sample content for the featured column.</p>
  </div>
);

export const ThreeColumns: Story = {
  render: (args) => (
    <NavigationMenuPrimitive.Root>
      <NavigationMenuPanel {...args}>
        {destinations}
        {resources}
        {featured}
      </NavigationMenuPanel>
    </NavigationMenuPrimitive.Root>
  ),
};

export const AllVariants: Story = {
  render: (args) => (
    <NavigationMenuPrimitive.Root aria-label="Panel examples">
      <VariantGallery
        variants={[
          [
            "One column",
            <NavigationMenuPanel key="one-column" {...args}>
              {destinations}
            </NavigationMenuPanel>,
          ],
          [
            "Two columns",
            <NavigationMenuPanel key="two-columns" {...args}>
              {destinations}
              {resources}
            </NavigationMenuPanel>,
          ],
          [
            "Three columns",
            <NavigationMenuPanel key="three-columns" {...args}>
              {destinations}
              {resources}
              {featured}
            </NavigationMenuPanel>,
          ],
        ]}
        wide
      />
    </NavigationMenuPrimitive.Root>
  ),
};
