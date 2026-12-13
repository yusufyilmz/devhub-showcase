import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Listing } from "./Listing";

const meta = {
  args: {
    body: "Daylight, a communal table, and room for eight participants.",
    factLabel: "FLOOR AREA",
    image: {
      alt: "Figma artwork",
      src: new URL("./shared-studio.png?no-inline", import.meta.url).href,
    },
    kind: "STUDIO SPACE",
    title: "Shared studio, Eixample",
    value: "45 m²",
  },
  component: Listing,
  globals: { brand: "default", mode: "light", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-property-listings-listing",
  parameters: { layout: "padded", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Property Listings/Listing",
} satisfies Meta<typeof Listing>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Shared studio, Eixample" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Figma artwork" })).toBeVisible();
  },
};

export const Narrow: Story = {
  ...Wide,
  args: { layout: "narrow" },
  render: (args) => (
    <div className="mx-auto max-w-[335px]">
      <Listing {...args} />
    </div>
  ),
};
