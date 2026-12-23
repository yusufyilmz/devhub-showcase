import { useEffect, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { WorkoutSection, type WorkoutSectionProps } from "./WorkoutSection";

const base = {
  access: "edit",
  emptyLabel: "No exercises planned",
  eyebrow: "Thursday · Studio session",
  title: "Strength session",
} as const;
const overview = {
  ...base,
  description: "Three exercises with dumbbells.",
  exercises: [
    {
      completed: true,
      id: "squat",
      sets: "3 sets · 10 reps",
      status: "Done",
      title: "Goblet squat",
    },
    { completed: false, id: "row", sets: "3 sets · 8 reps", title: "Row" },
    { completed: "indeterminate", id: "press", sets: "2 sets · 8 reps", title: "Press" },
  ],
  layout: "exercise-plan",
  notes: { onChange: fn(), placeholder: "Notes for next time", title: "Session notes", value: "" },
  onStart: fn(),
  onToggleExercise: fn(),
  startLabel: "Start workout",
  status: "In progress",
} as const;
const set = {
  ...base,
  action: { invoke: fn(), label: "Log set" },
  caption: "Previous session · 8 reps at 12 kg",
  context: "Dumbbells",
  exercise: "Row",
  history: {
    sets: [{ detail: "8 reps · 12 kg", id: "one", label: "Set 1", state: "Logged" }],
    title: "Set history",
  },
  inputs: { load: "12.5", loadLabel: "Load (kg)", onChange: fn(), reps: "8", repsLabel: "Reps" },
  layout: "set-logger",
  phase: "working-set",
  setLabel: "Set 2 of 3",
  status: "Working set",
} as const;

const meta = {
  component: WorkoutSection,
  id: "pageforge-fitness-workout",
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof WorkoutSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OutsideRange: Story = {
  args: {
    ...set,
    action: { ...set.action, disabled: true },
    caption: "Enter up to 200 reps.",
    inputs: { ...set.inputs, reps: "201" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Log set" })).toBeDisabled();
    await expect(canvas.getByLabelText("Reps")).toBeEnabled();
  },
};

function PlanHost(props: WorkoutSectionProps) {
  const [rows, update] = useState<
    Extract<WorkoutSectionProps, { layout: "exercise-plan" }>["exercises"]
  >(props.layout === "exercise-plan" ? props.exercises : []);
  const [note, write] = useState("");
  if (props.layout !== "exercise-plan") return null;
  return (
    <WorkoutSection
      {...props}
      exercises={rows}
      notes={{
        ...overview.notes,
        onChange: (value) => {
          write(value);
          props.notes?.onChange?.(value);
        },
        value: note,
      }}
      onToggleExercise={(id, completed) => {
        props.onToggleExercise?.(id, completed);
        update(
          rows.map((row) =>
            row.id === id ? { ...row, completed, status: completed ? "Done" : undefined } : row,
          ),
        );
      }}
      progress={`${rows.filter((row) => row.completed === true).length} of ${rows.length} completed`}
    />
  );
}
export const Overview: Story = {
  args: overview,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("In progress");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Row" }));
    await expect(canvas.getByText("2 of 3 completed")).toBeVisible();
    await expect(overview.onToggleExercise).toHaveBeenCalledWith("row", true);
    const notes = canvas.getByRole("textbox", { name: "Session notes" });
    await userEvent.type(notes, "Bring a band");
    await expect(notes).toHaveValue("Bring a band");
    await expect(overview.notes.onChange).toHaveBeenLastCalledWith("Bring a band");
    await userEvent.click(canvas.getByRole("button", { name: "Start workout" }));
    await expect(overview.onStart).toHaveBeenCalledOnce();
  },
  render: (args) => <PlanHost {...args} />,
};

function LoggerHost(props: WorkoutSectionProps) {
  const [values, update] = useState({ load: "12.5", reps: "8" });
  const [recorded, save] = useState(false);
  if (props.layout !== "set-logger" || !("inputs" in props)) return null;
  if (recorded) {
    const detail = `${values.reps} reps · ${values.load} kg`;
    return (
      <WorkoutSection
        {...props}
        action={undefined}
        caption={detail}
        history={{
          sets: [
            ...set.history.sets,
            { detail, id: "new", label: props.setLabel, state: "Logged" },
          ],
          title: "Set history",
        }}
        phase="logged"
        status="Complete"
      />
    );
  }
  return (
    <WorkoutSection
      {...props}
      action={
        props.action && {
          invoke: () => {
            props.action?.invoke();
            save(true);
          },
          label: props.action.label,
        }
      }
      inputs={{
        ...props.inputs,
        ...values,
        onChange: (change) => {
          props.inputs.onChange?.(change);
          update({ ...values, ...change });
        },
      }}
    />
  );
}
export const WorkingSet: Story = {
  args: set,
  play: async ({ canvas, userEvent }) => {
    const reps = canvas.getByRole("spinbutton", { name: "Reps" });
    await userEvent.clear(reps);
    await expect(canvas.getByRole("button", { name: "Log set" })).toBeDisabled();
    await userEvent.type(reps, "10");
    await expect(set.inputs.onChange).toHaveBeenLastCalledWith({ reps: "10" });
    await userEvent.click(canvas.getByRole("button", { name: "Log set" }));
    await expect(set.action.invoke).toHaveBeenCalledOnce();
    await expect(canvas.getAllByText("10 reps · 12.5 kg")).toHaveLength(2);
  },
  render: (args) => <LoggerHost {...args} />,
};
const finish = { invoke: fn(), label: "Finish workout" };
export const LastSet: Story = {
  args: { ...set, action: finish, phase: "last-set", setLabel: "Set 3 of 3", status: "Last set" },
  globals: { mode: "dark" },
  play: async ({ canvas, userEvent }) => {
    const phone = canvas.getByTestId("phone");
    await phone.ownerDocument.fonts.ready;
    await expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth);
    await userEvent.click(canvas.getByRole("button", { name: "Finish workout" }));
    await expect(finish.invoke).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("status")).toHaveTextContent("Complete");
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[375px]" data-testid="phone">
      <LoggerHost {...args} />
    </div>
  ),
};

function RestHost(props: WorkoutSectionProps) {
  const [seconds, update] = useState(60);
  const [resumed, resumeSet] = useState(false);
  useEffect(() => {
    if (resumed) return;
    const end = Date.now() + 60_000;
    const interval = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      update(left);
      if (!left) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [resumed]);
  if (props.layout !== "set-logger" || props.phase !== "rest") return null;
  if (resumed) return <LoggerHost {...set} />;
  return (
    <WorkoutSection
      {...props}
      action={
        props.action && {
          invoke: () => {
            props.action?.invoke();
            resumeSet(true);
          },
          label: props.action.label,
        }
      }
      restRemaining={seconds === 60 ? "01:00" : `00:${String(seconds).padStart(2, "0")}`}
    />
  );
}
const resume = { invoke: fn(), label: "Resume" };
export const Rest: Story = {
  args: {
    ...set,
    action: resume,
    context: "Up next · Row",
    phase: "rest",
    restRemaining: "01:00",
    setLabel: "Rest between sets",
    status: "Rest",
  },
  parameters: { chromatic: { ignoreSelectors: ['[role="timer"]'] } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("timer")).toBeVisible();
    await expect(canvas.queryByRole("spinbutton")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Resume" }));
    await expect(resume.invoke).toHaveBeenCalledOnce();
    await expect(canvas.getByRole("status")).toHaveTextContent("Working set");
  },
  render: (args) => <RestHost {...args} />,
};
export const Logged: Story = {
  args: {
    ...set,
    action: undefined,
    caption: "8 reps at 12 kg",
    phase: "logged",
    status: "Complete",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("spinbutton")).not.toBeInTheDocument();
    await expect(canvas.getByText("8 reps · 12 kg")).toBeVisible();
  },
};
export const Empty: Story = { args: { ...overview, exercises: [] } };
export const Pending: Story = {
  args: { ...set, pending: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Log set" })).toBeDisabled();
  },
};
export const ReadOnly: Story = { args: { ...overview, access: "read" } };

export const AllVariants: StoryObj = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ default: meta, Empty, Logged, Pending, ReadOnly, Rest, WorkingSet }}
      wide
    />
  ),
};
