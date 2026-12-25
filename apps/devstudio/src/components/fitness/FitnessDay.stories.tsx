import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import type { Activity } from "@internal/lib/services/fitness";

import { FitnessDay } from "./FitnessDay";

const activities: Activity[] = [
  {
    completed: false,
    id: "session",
    items: [],
    kind: "workout",
    sets: [
      { done: true, exercise: "Goblet squat", id: "squat-1", kg: 8, reps: 9, target: 10 },
      { done: false, exercise: "Goblet squat", id: "squat-2", kg: 8, reps: null, target: 10 },
    ],
    time: "08:30",
    title: "Morning strength",
  },
  {
    completed: false,
    id: "lunch",
    items: [
      { checked: true, id: "soup", title: "Lentil soup" },
      { checked: false, id: "salad", title: "Wheat berry salad" },
    ],
    kind: "meal",
    sets: [],
    time: "12:30",
    title: "Lunch",
  },
  {
    completed: true,
    id: "snack",
    items: [{ checked: true, id: "snack", title: "Apple and walnuts" }],
    kind: "meal",
    sets: [],
    time: "",
    title: "Apple and walnuts",
  },
];
const meta = {
  args: {
    activities,
    onSelect: fn(),
    pending: false,
    save: fn(async () => true),
    selectedId: null,
  },
  component: FitnessDay,
  title: "App/Fitness/Fitness Day",
} satisfies Meta<typeof FitnessDay>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Schedule: Story = {
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Morning strength" }));
    await expect(args.onSelect).toHaveBeenCalledWith("session");
    await expect(args.save).not.toHaveBeenCalled();
  },
};
export const NoPlans: Story = {
  args: { activities: [] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("No activities planned for this day.")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Add workout" }));
    await expect(canvas.getByLabelText("Workout name")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
  },
};
export const Workout: Story = {
  args: { selectedId: "session" },
  play: async ({ canvas, args, userEvent }) => {
    const reps = canvas.getByRole("spinbutton", { name: "Reps" });
    await userEvent.clear(reps);
    await userEvent.type(reps, "201");
    const submit = canvas.getByRole("button", { name: "Log set" });
    await expect(submit).toBeDisabled();
    await userEvent.clear(reps);
    await userEvent.type(reps, "9");
    await userEvent.click(submit);
    await expect(args.save).toHaveBeenCalledWith({ action: "log", id: "squat-2", kg: 8, reps: 9 });
  },
};
export const Meal: Story = {
  args: { selectedId: "lunch" },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Wheat berry salad" }));
    await expect(args.save).toHaveBeenCalledWith({ action: "complete", done: true, id: "salad" });
  },
};
export const ReadOnly: Story = {
  args: { save: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox", { name: "Lunch" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Lunch" })).toBeEnabled();
    await expect(canvas.queryByRole("button", { name: "Add meal" })).not.toBeInTheDocument();
  },
};
export const Saving: Story = {
  args: { pending: true, selectedId: "lunch" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Mark as eaten" })).toBeDisabled();
  },
};
export const InvalidMeal: Story = {
  args: { activities: [] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add meal" }));
    await userEvent.type(canvas.getByLabelText("Meal name"), "Lunch");
    await userEvent.type(canvas.getByLabelText("Time"), "12:30");
    await userEvent.click(canvas.getByLabelText("Items (one per line)"));
    await userEvent.paste(Array.from({ length: 21 }, (_, i) => `Item ${i + 1}`).join("\n"));
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(canvas.getByRole("alert")).toBeVisible();
  },
};
