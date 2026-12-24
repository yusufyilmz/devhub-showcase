import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { research } from "../SectionViews.fixtures";
import { SectionCollection } from "./SectionCollection";

const meta = {
  args: { ...research, view: "cards" },
  component: SectionCollection,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof SectionCollection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Cards: Story = {};
export const Gallery: Story = { args: { view: "gallery" } };
export const Timeline: Story = { args: { view: "timeline" } };
export const List: Story = { args: { view: "list" } };
export const Paragraphs: Story = { args: { view: "paragraphs" } };
export const Masonry: Story = { args: { columns: 2, view: "masonry" } };
export const Accordion: Story = {
  args: { defaultOpenItemId: research.items[0]?.id, view: "accordion" },
};
export const Carousel: Story = { args: { view: "carousel" } };
export const Tabs: Story = {
  args: { view: "tabs" },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("tab", { name: "Prototypes" });
    await userEvent.click(next);
    await expect(next).toHaveAttribute("aria-selected", "true");
  },
};
