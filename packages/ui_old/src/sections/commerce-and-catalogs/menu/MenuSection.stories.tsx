import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { MenuSection } from "./MenuSection";

const meta = {
  args: sectionStory("menu"),
  component: MenuSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-menu-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Commerce And Catalogs/Menu/Menu Section",
} satisfies Meta<typeof MenuSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("menu", "compact") };

const restaurantMenu = {
  ...sectionStory("menu").section,
  items: [
    {
      body: "Smoked chickpeas, flatbread and herbs.",
      details: ["Plant-based", "Contains sesame"],
      id: "hummus",
      imageUrl: "/examples/restaurant-dish.svg",
      title: "Charred tomato hummus with warm flatbread",
      url: "",
      value: "€11",
    },
    {
      body: "Brown butter, crispy sage and toasted hazelnuts.",
      id: "gnocchi",
      title: "Potato gnocchi",
      url: "",
      value: "€18",
    },
    {
      body: "Ask the team for today's scoop.",
      id: "gelato",
      title: "Seasonal gelato",
      url: "",
    },
  ],
  title: "Tonight’s menu",
};

export const FeaturedMenu: Story = {
  args: { availability: { gnocchi: "Sold out" }, layout: "featured", section: restaurantMenu },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: /charred tomato hummus/i })).toBeVisible();
    await expect(canvas.getByText("Sold out")).toBeVisible();
  },
};

export const GroupedList: Story = {
  args: {
    categories: [
      { id: "plates", itemIds: ["hummus", "gnocchi"], title: "Small plates" },
      { id: "dessert", itemIds: ["gelato"], title: "Dessert" },
    ],
    layout: "grouped-list",
    section: { ...restaurantMenu, title: "Restaurant menu" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Dessert" })).toBeVisible();
    await expect(canvas.getByText("Seasonal gelato")).toBeVisible();
    await expect(canvas.getByText("€11")).toBeVisible();
  },
};
