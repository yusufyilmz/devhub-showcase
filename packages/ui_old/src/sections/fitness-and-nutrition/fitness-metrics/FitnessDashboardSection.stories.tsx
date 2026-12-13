import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { FitnessDashboardSection } from "./FitnessDashboardSection";

const meta = {
  args: {
    description: "Your schedule, hydration and next meal.",
    eyebrow: "Private · owner only",
    hydration: {
      goal: "of 2 L",
      label: "Hydration",
      logLabel: "Log 250 ml",
      onLog: fn(),
      ratio: 0.375,
      value: "0.75 L",
    },
    meal: {
      detail: "Chicken, quinoa, mixed greens and lemon dressing.",
      label: "Next meal",
      name: "Chicken & quinoa bowl",
      onOpen: fn(),
      openLabel: "View lunch",
      time: "13:00",
    },
    progress: {
      label: "Daily progress",
      note: "Includes individual workout sets.",
      percent: 15,
      summary: "2 of 13 tasks complete · 0 skipped",
    },
    title: "Daily progress",
  },
  component: FitnessDashboardSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-fitness-dashboard",
  tags: ["autodocs"],
} satisfies Meta<typeof FitnessDashboardSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DailyProgress: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("progressbar", { name: "Daily progress" })).toHaveAttribute(
      "aria-valuenow",
      "15",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Log 250 ml" }));
    await expect(args.hydration.onLog).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "View lunch" }));
    await expect(args.meal.onOpen).toHaveBeenCalledOnce();
  },
};
