import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Coffee, Dumbbell, Salad } from "lucide-react";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { FitnessAgendaSection } from "./FitnessAgendaSection";

const meta = {
  args: {
    access: "edit",
    activities: [
      {
        completed: true,
        description: "Overnight oats",
        icon: <Coffee />,
        id: "oats",
        time: "08:00",
        title: "Breakfast",
      },
      {
        completed: "indeterminate",
        description: "Bulgur salad",
        icon: <Salad />,
        id: "lunch",
        time: "13:00",
        title: "Lunch",
      },
      {
        completed: false,
        description: "Dumbbells · 3 exercises",
        icon: <Dumbbell />,
        id: "training",
        time: "18:00",
        title: "Strength session",
      },
    ],
    completedLabel: "Done",
    description: "Two meals and a strength session.",
    emptyLabel: "No activities planned",
    eyebrow: "Thursday · Personal agenda",
    markCompleteLabel: "Mark complete",
    onOpen: fn(),
    onToggleComplete: fn(),
    title: "Today",
    workoutLabel: "Workout",
  },
  component: FitnessAgendaSection,
  id: "pageforge-fitness-agenda",
  parameters: { layout: "fullscreen" },
  render: function Host(args) {
    const [activities, update] = useState(args.activities);
    return (
      <FitnessAgendaSection
        {...args}
        activities={activities}
        onToggleComplete={(id, completed) => {
          args.onToggleComplete?.(id, completed);
          update(activities.map((item) => (item.id === id ? { ...item, completed } : item)));
        }}
      />
    );
  },
} satisfies Meta<typeof FitnessAgendaSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const DailySchedule: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Breakfast" });
    await userEvent.click(box);
    await expect(box).not.toBeChecked();
    await expect(args.onToggleComplete).toHaveBeenCalledWith("oats", false);
    await userEvent.click(canvas.getByRole("button", { name: "Lunch" }));
    await expect(args.onOpen).toHaveBeenCalledWith("lunch");
  },
};
export const WorkoutFocus: Story = {
  args: { focusedActivityId: "training", layout: "workout-focus" },
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Mark complete" });
    await userEvent.click(box);
    await expect(box).toBeChecked();
    await expect(args.onToggleComplete).toHaveBeenCalledWith("training", true);
  },
};
export const Compact: Story = {
  args: WorkoutFocus.args,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[375px]" data-testid="phone">
        <Story />
      </div>
    ),
  ],
  globals: { mode: "dark" },
  play: async ({ canvas }) => {
    const phone = canvas.getByTestId("phone");
    await phone.ownerDocument.fonts.ready;
    await expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth);
    await expect(canvas.getByRole("button", { name: "Strength session" })).toBeVisible();
  },
};
export const Empty: Story = { args: { activities: [] } };
export const Pending: Story = { args: { pending: true } };
export const ReadOnly: Story = { args: { access: "read" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ DailySchedule, default: meta, Empty, Pending, ReadOnly, WorkoutFocus }}
      wide
    />
  ),
};
