import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { FitnessWeekSection } from "./FitnessWeekSection";

const meta = {
  args: {
    days: [
      {
        id: "mon",
        label: "Mon",
        training: "Strength",
        trainingCompleted: true,
        trainingKind: "strength",
        trainingNote: "Done",
      },
      {
        id: "tue",
        label: "Tue",
        training: "Walk",
        trainingCompleted: true,
        trainingKind: "cardio",
        trainingNote: "Done",
      },
      {
        id: "wed",
        label: "Wed",
        meals: "3 meals",
        mealsNote: "Planned",
        today: true,
        training: "Strength",
        trainingKind: "strength",
        trainingNote: "18:00",
      },
      { id: "thu", label: "Thu", training: "Rest", trainingKind: "rest" },
      { id: "fri", label: "Fri", training: "Run", trainingKind: "cardio", trainingNote: "07:00" },
    ],
    description: "Your weekly training and meal plan.",
    onOpenToday: fn(),
    openTodayLabel: "Open today",
    title: "Fitness Week",
  },
  component: FitnessWeekSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-fitness-week",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
} satisfies Meta<typeof FitnessWeekSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WeekOverview: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("Private · owner only")).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(5);
    await expect(canvas.getByRole("heading", { name: "Wed" })).toHaveAttribute(
      "aria-current",
      "date",
    );
    await expect(canvas.getByText("Rest")).toBeVisible();
    await expect(canvas.getByText("3 meals")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open today" }));
    await expect(args.onOpenToday).toHaveBeenCalledOnce();
  },
};

export const TrainingAndMeals: Story = {
  args: { layout: "training-and-meals" },
  play: async ({ canvas }) => {
    const training = within(canvas.getByRole("region", { name: "Training & recovery" }));
    const meals = within(canvas.getByRole("region", { name: "Meals" }));
    await expect(training.getAllByRole("listitem")).toHaveLength(5);
    await expect(training.getByText("18:00")).toBeVisible();
    await expect(meals.getAllByRole("listitem")).toHaveLength(1);
    await expect(meals.getByText("Wed")).toHaveAttribute("aria-current", "date");
    await expect(meals.getByText("3 meals")).toBeVisible();
    await expect(meals.getByText("Planned")).toBeVisible();
  },
};
