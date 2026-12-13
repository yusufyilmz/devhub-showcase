import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { WorkoutSection, type WorkoutSectionProps } from "./WorkoutSection";

const meta = {
  component: WorkoutSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-workout",
  tags: ["autodocs"],
} satisfies Meta<typeof WorkoutSection>;

export default meta;
type Story = Omit<StoryObj<typeof meta>, "args"> & { args: WorkoutSectionProps };

const completeSet = fn();
const editSet = fn();
const resumeWorkout = fn();
const activeSet = {
  action: { invoke: completeSet, label: "Log set" },
  caption: "Previous set: 8 reps at 12 kg",
  description: "Strength session · exercise 2 of 5",
  exercise: "Dumbbell press",
  eyebrow: "Private workout",
  history: {
    sets: [
      { detail: "8 reps · 12 kg", id: "set1", label: "Set 1", state: "Logged" },
      { detail: "8 reps · 12 kg", id: "set2", label: "Set 2", state: "Current" },
      { detail: "Target: 8 reps", id: "set3", label: "Set 3", state: "Planned" },
    ],
    title: "Set history",
  },
  inputs: { load: "12", loadLabel: "Load (kg)", onChange: editSet, reps: "8", repsLabel: "Reps" },
  layout: "set-logger",
  phase: "working-set",
  progress: "4 of 15 sets logged",
  setLabel: "Set 2 of 3",
  status: "Working set",
  title: "Dumbbell press",
} satisfies WorkoutSectionProps;

export const ExercisePlan: Story = {
  args: {
    back: { invoke: fn(), label: "Back to Today" },
    description: "18:00 · 5 exercises · about 45 min",
    exercises: [
      {
        completed: true,
        id: "squat",
        sets: "3 sets · 10 reps",
        status: "Done",
        title: "Goblet squat",
      },
      { id: "press", sets: "3 sets · 8 reps", title: "Dumbbell press" },
      { id: "row", sets: "3 sets · 8 reps", title: "Row" },
      { id: "hinge", sets: "3 sets · 8 reps", title: "Hip hinge" },
      { id: "plank", sets: "3 sets · 30 seconds", title: "Plank" },
    ],
    eyebrow: "Private workout",
    layout: "exercise-plan",
    notes: {
      onChange: fn(),
      placeholder: "Notes for next time",
      title: "Session notes",
      value: "",
    },
    onStart: fn(),
    onToggleExercise: fn(),
    progress: "1 of 5 exercises completed",
    startLabel: "Log next set",
    status: "In progress",
    title: "Strength session",
  },
};

export const WorkingSet: Story = {
  args: activeSet,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Working set");
    await expect(canvas.getByRole("heading", { name: "Set history" })).toBeVisible();
    const reps = canvas.getByRole("spinbutton", { name: "Reps" });
    await expect(reps).toHaveValue(8);
    await userEvent.clear(reps);
    await expect(editSet).toHaveBeenCalledWith({ reps: "" });
    await userEvent.click(canvas.getByRole("button", { name: "Log set" }));
    await expect(completeSet).toHaveBeenCalledOnce();
  },
};

export const Rest: Story = {
  args: {
    ...activeSet,
    action: { invoke: resumeWorkout, label: "Skip rest" },
    caption: "Next: dumbbell press · set 3 of 3",
    exercise: "Rest interval",
    phase: "rest",
    progress: "5 of 15 sets logged",
    restRemaining: "01:30",
    setLabel: "Rest between sets",
    status: "Rest",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("timer")).toHaveTextContent("01:30");
  },
};

export const LastSet: Story = {
  args: { ...activeSet, phase: "last-set", setLabel: "Set 3 of 3", status: "Last set" },
};

export const Logged: Story = {
  args: {
    ...activeSet,
    action: { invoke: fn(), label: "Back to Today" },
    caption: "24 total reps · 12 kg per set",
    exercise: "3 of 3 logged",
    history: {
      ...activeSet.history,
      sets: activeSet.history.sets.map((set) => ({ ...set, state: "Logged" })),
    },
    phase: "logged",
    progress: "6 of 15 sets logged",
    setLabel: "Exercise logged",
    status: "Complete",
  },
};
