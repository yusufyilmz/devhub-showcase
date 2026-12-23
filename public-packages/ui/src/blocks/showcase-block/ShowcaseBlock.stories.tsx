import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { siteFixtures } from "../../displays/site-mockup/fixtures";
import { ShowcaseBlock } from "./ShowcaseBlock";

const meta = {
  args: {
    accent: "Start from an example.",
    description: "Each one is a real theme with sample content.",
    eyebrow: "EXAMPLES",
    headingId: "examples",
    items: Object.values(siteFixtures).map((site) => ({
      actionLabel: "Use template",
      href: "#template",
      id: site.kind,
      label: site.kind,
      site,
    })),
    labels: { next: "Next", preview: "Preview", previous: "Previous", showSlide: "Show example" },
    title: "Built with one studio.",
  },
  component: ShowcaseBlock,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Blocks/Showcase Block",
} satisfies Meta<typeof ShowcaseBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Show example 2/ }));
    await expect(await canvas.findByText("2 / 5")).toBeVisible();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <ShowcaseBlock {...args} />
      <ShowcaseBlock {...args} headingId="one-example" items={args.items.slice(0, 1)} />
    </div>
  ),
};
