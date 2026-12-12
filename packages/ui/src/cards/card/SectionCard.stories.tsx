import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionCard } from "./SectionCard";

const meta = {
  args: {
    children:
      "Interviews, synthesis and usability tests that turn assumptions into a clear direction.",
    description: "Understand your audience.",
    title: "Design research",
  },
  component: SectionCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Card/Section Card",
} satisfies Meta<typeof SectionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Glass: Story = { args: { type: "glass" } };
export const Gradient: Story = { args: { type: "gradient" } };
export const Subtle: Story = { args: { type: "subtle" } };
