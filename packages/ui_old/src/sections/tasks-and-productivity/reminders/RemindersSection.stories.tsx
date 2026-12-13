import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { RemindersSection } from "./RemindersSection";

const meta = {
  args: {
    description: "Choose when to get a nudge for meals, water and training.",
    eyebrow: "Private · owner only",
    labels: {
      enabled: (title: string) => `Enable ${title}`,
      name: "Reminder title",
      recurrence: "Repeat",
      time: "Time",
    },
    onChange: fn(),
    onSave: fn(),
    recurrenceOptions: [
      { label: "Weekdays", value: "weekdays" },
      { label: "Every day", value: "daily" },
    ],
    reminders: [
      {
        enabled: true,
        id: "workout",
        recurrence: "weekdays",
        time: "17:30",
        title: "Workout reminder",
      },
      { enabled: false, id: "water", recurrence: "daily", time: "10:00", title: "Water reminder" },
    ],
    saveLabel: "Save reminders",
    scheduleLabel: "Schedule · Europe/Madrid",
    title: "Reminders",
  },
  component: RemindersSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-reminders",
  tags: ["autodocs"],
} satisfies Meta<typeof RemindersSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ScheduleSettings: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const reminder = canvas.getByRole("switch", { name: "Enable Water reminder" });
    await expect(reminder).not.toBeChecked();
    await userEvent.click(reminder);
    await expect(args.onChange).toHaveBeenCalledWith("water", { enabled: true });
    await expect(canvas.getAllByRole("combobox", { name: "Repeat" })).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", { name: "Save reminders" }));
    await expect(args.onSave).toHaveBeenCalledOnce();
  },
};
