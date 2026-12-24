import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionGrid } from "./SectionGrid";
import { research } from "./SectionViews.fixtures";

const meta = {
  args: research,
  component: SectionGrid,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Grid",
} satisfies Meta<typeof SectionGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const Gallery: Story = { args: { variant: "gallery" } };
