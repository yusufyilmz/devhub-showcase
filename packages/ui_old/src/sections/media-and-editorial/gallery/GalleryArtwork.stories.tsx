import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { GalleryArtwork } from "./GalleryArtwork";

const meta = {
  args: { href: "/work/atlas", index: "01 / 04", title: "Atlas interface" },
  component: GalleryArtwork,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-gallery-grid-section-artwork",
  title: "UI Old/Sections/Media And Editorial/Gallery/Gallery Artwork",
} satisfies Meta<typeof GalleryArtwork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Feature: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: /Atlas interface/ });
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};
export const Wide: Story = { args: { size: "wide" } };
export const Tile: Story = { args: { size: "tile" } };
export const Phone: Story = { args: { size: "phone" } };
export const Hover: Story = { args: { state: "hover" } };
export const Focus: Story = { args: { state: "focus" } };
