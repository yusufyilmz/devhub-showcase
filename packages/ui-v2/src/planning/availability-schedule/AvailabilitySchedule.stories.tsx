import type { Meta, StoryObj } from "@storybook/react-vite";

import { AvailabilitySchedule } from "./AvailabilitySchedule";

const full = (id: string) => [{ endTime: "17:00", id, startTime: "09:00" }];
const open = (day: string) => ({ day, enabled: true, windows: full(day) });
const closed = (day: string) => ({ day, enabled: false, windows: [] });

const week = [
  open("Monday"),
  open("Tuesday"),
  {
    day: "Wednesday",
    enabled: true,
    windows: [
      { endTime: "12:00", id: "w1", startTime: "09:00" },
      { endTime: "17:00", id: "w2", startTime: "13:00" },
    ],
  },
  open("Thursday"),
  open("Friday"),
  closed("Saturday"),
  closed("Sunday"),
];

const meta = {
  args: {
    days: week,
    description: "Choose when people can book time with you.",
    onAddWindow: () => {},
    onRemoveWindow: () => {},
    onSave: () => {},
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
export const Compact: Story = {
  args: { layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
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
