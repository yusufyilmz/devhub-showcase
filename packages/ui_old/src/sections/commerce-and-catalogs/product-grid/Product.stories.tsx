import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Product } from "./Product";

const meta = {
  args: {
    image: {
      alt: "Figma artwork",
      src: new URL("./signal-poster.png?no-inline", import.meta.url).href,
    },
    price: "€22",
    title: "Signal poster",
  },
  component: Product,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-commerce-catalogs-product-grid-product",
  parameters: { layout: "padded", pageCanvas: true },
  title: "UI Old/Sections/Commerce And Catalogs/Product Grid/Product",
} satisfies Meta<typeof Product>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignalPoster: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Signal poster" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Figma artwork" })).toBeVisible();
  },
};
