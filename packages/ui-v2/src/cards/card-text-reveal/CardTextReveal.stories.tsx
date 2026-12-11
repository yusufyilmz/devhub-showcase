import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardTextReveal } from "./CardTextReveal";

const meta = {
  args: {
    children: "The full story, revealed on demand.",
    title: "Why it matters",
  },
  component: CardTextReveal,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Card Text Reveal",
} satisfies Meta<typeof CardTextReveal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = { args: { state: "closed" } };
export const Open: Story = { args: { state: "open" } };
export const Interactive: Story = {};
