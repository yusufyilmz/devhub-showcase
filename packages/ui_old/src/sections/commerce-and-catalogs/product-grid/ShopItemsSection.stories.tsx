import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ShopItemsSection } from "./ShopItemsSection";

const meta = {
  args: sectionStory("shop-items"),
  component: ShopItemsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-shop-items-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Commerce And Catalogs/Product Grid/Shop Items Section",
} satisfies Meta<typeof ShopItemsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("shop-items", "compact") };

const stock = sectionStory("shop-items");

export const ProductGrid: Story = {
  args: {
    ...stock,
    section: {
      ...stock.section,
      items: [
        {
          body: "Hand-glazed ceramic.",
          id: "vase",
          imageUrl: "/examples/shop-vase.svg",
          title: "Studio vase",
          url: "",
          value: "€48",
        },
        {
          body: "A daily cup for coffee or tea.",
          id: "mug",
          imageUrl: "/examples/shop-mug.svg",
          title: "Glazed mug",
          url: "",
          value: "€22",
        },
        {
          body: "Linen shade and a warm glow.",
          id: "lamp",
          imageUrl: "/examples/shop-lamp.svg",
          title: "Linen lamp",
          url: "",
          value: "€84",
        },
      ],
      title: "Product grid",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Linen lamp" })).toBeVisible();
    await expect(canvas.getByText("€84")).toBeVisible();
  },
};
