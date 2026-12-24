import type { Meta, StoryObj } from "@storybook/react-vite";

import { research } from "../SectionViews.fixtures";
import { SectionGrid } from "./SectionGrid";

const meta = {
  args: research,
  component: SectionGrid,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Section/Section Grid",
} satisfies Meta<typeof SectionGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const Gallery: Story = { args: { variant: "gallery" } };
