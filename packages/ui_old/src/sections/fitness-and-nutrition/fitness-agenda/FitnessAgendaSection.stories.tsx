import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, Dumbbell, Utensils } from "lucide-react";
import { expect, fn, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { FitnessAgendaSection } from "./FitnessAgendaSection";

const meta = {
  args: {
    activities: [
      {
        completed: true,
        description: "10 minutes",
        icon: <Activity aria-hidden="true" className="size-5" />,
        id: "mobility",
        time: "07:30",
        title: "Mobility",
      },
      {
        description: "Quinoa bowl",
        icon: <Utensils aria-hidden="true" className="size-5" />,
        id: "lunch",
        time: "12:30",
        title: "Lunch",
      },
      {
        description: "5 exercises",
        icon: <Dumbbell aria-hidden="true" className="size-5" />,
        id: "strength",
        time: "18:00",
        title: "Strength",
      },
    ],
    focusedActivityId: "strength",
    onOpen: fn(),
    onToggleComplete: fn(),
    title: "Fitness Agenda",
  },
  component: FitnessAgendaSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-fitness-agenda",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
} satisfies Meta<typeof FitnessAgendaSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DailySchedule: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Private · owner only")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Fitness Agenda" })).toBeVisible();
    await expect(canvas.getByText("Your activities for today.")).toBeVisible();
    await expect(canvas.getByRole("checkbox", { name: "Complete Mobility" })).toBeChecked();
    const orders = canvas
      .getAllByRole("listitem")
      .map((row) => within(row).getByText(/^\d{2}:\d{2}$/).textContent);
    await expect(orders).toEqual(["07:30", "12:30", "18:00"]);
    await userEvent.click(canvas.getByRole("button", { name: "Open Strength" }));
    await expect(args.onOpen).toHaveBeenCalledWith("strength");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Complete Strength" }));
    await expect(args.onToggleComplete).toHaveBeenCalledWith("strength", true);
  },
};

export const WorkoutFocus: Story = {
  args: { layout: "workout-focus" },
  play: async ({ args, canvas, userEvent }) => {
    const featured = within(canvas.getByRole("article", { name: "Strength" }));
    await expect(featured.getByText("Workout")).toBeVisible();
    await expect(featured.getByText("5 exercises")).toBeVisible();
    await expect(featured.getByText("18:00")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await expect(
      canvas.queryByRole("checkbox", { name: "Complete Strength" }),
    ).not.toBeInTheDocument();

    const complete = featured.getByRole("checkbox", { name: "Mark complete" });
    await expect(complete).not.toBeChecked();
    complete.focus();
    await userEvent.keyboard(" ");
    await expect(args.onToggleComplete).toHaveBeenCalledWith("strength", true);
    await userEvent.click(canvas.getByRole("button", { name: "Open Lunch" }));
    await expect(args.onOpen).toHaveBeenCalledWith("lunch");
  },
};
