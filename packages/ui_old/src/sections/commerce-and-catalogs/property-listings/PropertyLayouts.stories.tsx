import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PropertyLayouts } from "./PropertyLayouts";

const meta = {
  args: {
    fields: [
      {
        id: "purpose",
        label: "Looking to",
        options: [
          { label: "Buy", value: "buy" },
          { label: "Rent", value: "rent" },
        ],
        value: "buy",
      },
      { id: "area", label: "Area", options: [{ label: "Any area", value: "all" }], value: "all" },
      { id: "rooms", label: "Rooms", options: [{ label: "2 or more", value: "2" }], value: "2" },
      { id: "budget", label: "Budget", options: [{ label: "Any", value: "any" }], value: "any" },
    ],
    onSearch: fn(),
    searchLabel: "Search",
    title: "Find a place by the facts, not the adjectives.",
  },
  component: PropertyLayouts,
  id: "ui-old-sections-commerce-catalogs-property-layouts",
  title: "UI Old/Sections/Commerce And Catalogs/Property Listings/Property Layouts",
} satisfies Meta<typeof PropertyLayouts>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SearchHero: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Looking to" }), "rent");
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(args.onSearch).toHaveBeenCalledWith({
      area: "all",
      budget: "any",
      purpose: "rent",
      rooms: "2",
    });
  },
};
export const SearchableListings: Story = {
  args: {
    results: {
      items: [
        {
          action: { href: "/properties/garden", label: "Request viewing" },
          details: "3 bed · 1 bath · 124 m² · 1998",
          id: "garden",
          kind: "For sale",
          price: "€385,000",
          title: "Garden house, Uplands",
        },
        {
          action: { href: "/properties/brick", label: "Request viewing" },
          details: "2 bed · 1 bath · 78 m² · 3rd floor",
          id: "brick",
          kind: "To rent",
          price: "€1,150 / month",
          title: "Brick block flat, Old Town",
        },
        {
          action: { href: "/properties/water", label: "Request viewing" },
          details: "4 bed · 2 bath · 190 m² · 2014",
          id: "water",
          kind: "For sale",
          price: "€620,000",
          title: "Low house on the water",
        },
      ],
      order: "Newest first",
      title: "3 homes",
    },
  },
};
