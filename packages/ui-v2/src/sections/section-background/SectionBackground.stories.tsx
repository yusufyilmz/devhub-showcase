import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionBackground } from "./SectionBackground";

const meta = {
  args: {
    children: <p className="relative p-6 text-sm font-medium">Section content</p>,
    className: "h-72 w-full max-w-xl",
  },
  component: SectionBackground,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Sections/Section Background",
} satisfies Meta<typeof SectionBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGradient: Story = {
  args: { gradient: "primary", overlay: "subtle" },
};

export const WithEffect: Story = {
  args: { effect: "aurora", radius: "lg" },
};
