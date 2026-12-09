import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { type CollectionGridItem, CollectionGridSection } from "./CollectionGridSection";

const stock: readonly CollectionGridItem[] = [
  {
    category: "ceramics",
    id: "vase",
    image: { alt: "", src: "/examples/shop-vase.svg" },
    price: "€48.00",
    title: "Studio vase",
  },
  {
    category: "ceramics",
    id: "mug",
    image: { alt: "", src: "/examples/shop-mug.svg" },
    price: "€22.00",
    title: "Glazed mug",
  },
  {
    category: "lighting",
    id: "lamp",
    image: { alt: "", src: "/examples/shop-lamp.svg" },
    price: "€84.00",
    title: "Linen lamp",
  },
  {
    category: "paper",
    id: "poster",
    image: { alt: "", src: "/examples/signal-cover.svg" },
    price: "€18.00",
    title: "Signal poster",
  },
];

const meta = {
  args: { items: stock, layout: "editorial", title: "Showroom" },
  component: CollectionGridSection,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Collection Grid",
} satisfies Meta<typeof CollectionGridSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EditorialCollections: Story = {
  args: {
    items: stock.slice(0, 3).map(({ id, image, category }, index) => ({
      href: `#collection-${id}`,
      id,
      image,
      title: ["Objects", "Tabletop", "Lighting"][index] ?? category ?? id,
    })),
  },
};

export const FilteredShopGrid: Story = {
  args: {
    emptyMessage: "This collection has no products yet.",
    filters: {
      allLabel: "Shop all",
      label: "Shop collections",
      options: [
        { id: "ceramics", label: "Ceramics" },
        { id: "lighting", label: "Lighting" },
        { id: "paper", label: "Paper goods" },
      ],
    },
    layout: "filtered",
    title: "Wild Grove",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await userEvent.click(canvas.getByRole("button", { name: "Lighting" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByRole("heading", { name: "Linen lamp" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Shop all" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
  },
};
