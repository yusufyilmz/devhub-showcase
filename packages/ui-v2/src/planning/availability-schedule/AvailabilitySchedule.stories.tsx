import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvailabilitySchedule } from "./AvailabilitySchedule";

const meta = {
  args: {
    days: [
      {
        day: "Monday",
        enabled: true,
        windows: [{ endTime: "17:00", id: "m1", startTime: "09:00" }],
      },
      {
        day: "Tuesday",
        enabled: true,
        windows: [{ endTime: "17:00", id: "t1", startTime: "09:00" }],
      },
      { day: "Wednesday", enabled: false, windows: [] },
    ],
    description: "Choose when people can book time with you.",
    saveHelper: "Changes apply to future bookings.",
    timezone: "Europe/Madrid",
    title: "Weekly availability",
  },
  component: AvailabilitySchedule,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/AvailabilitySchedule",
} satisfies Meta<typeof AvailabilitySchedule>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InvalidWindow: Story = {
  args: {
    days: [
      {
        day: "Monday",
        enabled: true,
        windows: [
          {
            endTime: "08:00",
            id: "m1",
            startTime: "09:00",
            validationMessage: "End time must be after start time.",
          },
        ],
      },
    ],
  },
};
