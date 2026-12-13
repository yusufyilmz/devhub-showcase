import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { CardTextReveal } from "./CardTextReveal";

const meta = {
  args: {
    children: "The full story, revealed on demand.",
    title: "Why it matters",
  },
  component: CardTextReveal,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Card Text Reveal",
} satisfies Meta<typeof CardTextReveal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = { args: { state: "closed" } };
export const Open: Story = { args: { state: "open" } };
export const Interactive: Story = {};

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Explore the findings" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Closed", <CardTextReveal key="Closed" {...args} state="closed" />],
        ["Open", <CardTextReveal key="Open" {...args} state="open" />],
        [
          "Interactive",
          <CardTextReveal key="Interactive" {...args} title="Explore the findings" />,
        ],
        [
          "Initially open",
          <CardTextReveal key="Initially open" {...args} defaultOpen title="Read the summary" />,
        ],
      ]}
    />
  ),
};
