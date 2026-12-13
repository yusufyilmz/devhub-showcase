import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { FitnessMetricsSection } from "./FitnessMetricsSection";

const meta = {
  args: {
    description: "Training, hydration and meals.",
    eyebrow: "Private · owner only",
    metrics: [
      {
        current: 1200,
        goal: 2000,
        id: "water",
        label: "Water · 2 L goal",
        summary: "1.2 L of 2 L",
        value: "1.2 L",
      },
      {
        current: 2,
        goal: 3,
        id: "meals",
        label: "Meals logged",
        summary: "2 of 3 logged",
        value: "2 / 3",
      },
    ],
    nextSession: { label: "Next · Strength session", time: "18:00" },
    title: "Today at a glance",
  },
  component: FitnessMetricsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-fitness-metrics",
  tags: ["autodocs"],
} satisfies Meta<typeof FitnessMetricsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Summary: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("18:00")).toBeVisible();
    await expect(canvas.getByRole("progressbar", { name: "Water · 2 L goal" })).toHaveAttribute(
      "aria-valuetext",
      "1.2 L of 2 L",
    );
    await expect(canvas.getByRole("progressbar", { name: "Meals logged" })).toHaveAttribute(
      "aria-valuetext",
      "2 of 3 logged",
    );
  },
};
