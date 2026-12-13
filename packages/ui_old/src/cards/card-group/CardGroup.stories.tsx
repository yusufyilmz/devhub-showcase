import type { Meta, StoryObj } from "@storybook/react-vite";

import { cardStoryImages } from "../../storybook/card-story-images";
import { CardGroup } from "./CardGroup";

const meta = {
  component: CardGroup,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Cards/Card Group",
} satisfies Meta<typeof CardGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Focus: Story = {
  args: {
    className: "mx-auto w-full max-w-[1056px]",
    withFocus: [
      { src: cardStoryImages.morning, title: "First light" },
      { src: cardStoryImages.noon, title: "Midday" },
      { src: cardStoryImages.evening, title: "Last light" },
    ],
  },
};

export const Expandable: Story = {
  args: {
    className: "mx-auto w-full max-w-xl",
    withExpandable: [
      {
        content: "Notes for the first item.",
        id: "alpha",
        thumbnail: cardStoryImages.morning,
        title: "Alpha",
      },
      { content: "Notes for the second item.", id: "beta", title: "Beta" },
    ],
  },
};

export const Metrics: Story = {
  args: {
    className: "w-full max-w-[1056px]",
    withMetrics: [
      {
        change: "+12.5%",
        detail: "Visitors for the last 6 months",
        direction: "up",
        label: "Total revenue",
        trend: "Trending up this month",
        value: "$1,250.00",
      },
      {
        change: "-20%",
        detail: "Acquisition needs attention",
        direction: "down",
        label: "New customers",
        trend: "Down 20% this period",
        value: "1,234",
      },
      {
        change: "+4.5%",
        detail: "Meets growth projections",
        direction: "up",
        label: "Growth rate",
        trend: "Steady performance increase",
        value: "4.5%",
      },
      {
        change: "+3.2%",
        detail: "For the last 30 days",
        direction: "up",
        label: "Active accounts",
        trend: "Usage is steady",
        value: "8,356",
      },
    ],
  },
};

export const CompactFocus: Story = {
  args: Focus.args,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[320px]">
        <Story />
      </div>
    ),
  ],
};

export const CompactMetrics: Story = {
  args: Metrics.args,
  decorators: CompactFocus.decorators,
};
