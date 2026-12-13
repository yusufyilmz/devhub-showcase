import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { catalogArtwork } from "../artwork/catalog-artwork";
import { type CollectionGridItem, CollectionGridSection } from "./CollectionGridSection";

const stock: readonly CollectionGridItem[] = [
  {
    actionLabel: "View item",
    category: "table",
    href: "#wobble-cup",
    id: "cup",
    image: { alt: "", src: catalogArtwork.cup },
    price: "€18",
    title: "Wobble cup",
  },
  {
    actionLabel: "Sample item",
    category: "light",
    id: "lamp",
    image: { alt: "", src: catalogArtwork.lamp },
    price: "€64",
    title: "Sunny lamp",
  },
  {
    actionLabel: "Sample item",
    category: "desk",
    id: "tray",
    image: { alt: "", src: catalogArtwork.tray },
    price: "€24",
    title: "Loop tray",
  },
  {
    actionLabel: "Sample item",
    category: "table",
    id: "vase",
    image: { alt: "", src: catalogArtwork.vase },
    price: "€32",
    title: "Wave vase",
  },
];

const meta = {
  args: { items: stock, layout: "editorial", title: "Showroom" },
  component: CollectionGridSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-collection-grid",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Collection Grid/Collection Grid Section",
} satisfies Meta<typeof CollectionGridSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EditorialCollections: Story = {
  args: {
    items: [
      {
        description: "Ember chair and two stools",
        id: "seating",
        image: { alt: "", src: catalogArtwork.chair },
        title: "Seating",
      },
      {
        description: "Dome and floor lamps",
        id: "light",
        image: { alt: "", src: catalogArtwork.lamp },
        title: "Light",
      },
      {
        description: "Brass and glass studies",
        id: "objects",
        image: { alt: "", src: catalogArtwork.object },
        title: "Objects",
      },
    ],
    title: undefined,
  },
};

export const FilteredShopGrid: Story = {
  args: {
    emptyMessage: "This collection has no products yet.",
    filters: {
      allLabel: "Shop all",
      label: "Shop collections",
      options: [
        { id: "table", label: "Table" },
        { id: "light", label: "Light" },
        { id: "desk", label: "Desk" },
      ],
    },
    layout: "filtered",
    title: "Some things are just fun to have.",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await userEvent.click(canvas.getByRole("button", { name: "Light" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByRole("heading", { name: "Sunny lamp" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Shop all" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
  },
};
