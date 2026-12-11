import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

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
  title: "UI V2/Planning/Availability Schedule",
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
/** The default wide layout in a phone-sized container stacks instead of overlapping. */
export const WideInNarrowContainer: Story = {
  args: {
    days: [
      {
        day: "Wednesday",
        enabled: true,
        windows: [
          { endTime: "12:00", id: "n1", startTime: "09:00" },
          {
            endTime: "12:30",
            id: "n2",
            startTime: "13:00",
            validationMessage: "End time must be after start time.",
          },
        ],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('[data-slot="availability-schedule"]') as HTMLElement;
    const edge = card.getBoundingClientRect().right;
    for (const control of card.querySelectorAll("input, button")) {
      await expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(edge);
    }
  },
};
