import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { AvailabilitySchedule } from "./AvailabilitySchedule";
import { SchedulingAvailabilityDay } from "./SchedulingAvailabilityDay";
import { SchedulingTimeWindow } from "./SchedulingTimeWindow";

const meta = {
  component: AvailabilitySchedule,
  parameters: { layout: "padded" },
  subcomponents: { SchedulingAvailabilityDay, SchedulingTimeWindow },
  tags: ["autodocs"],
  title: "UI/Planning/Availability Schedule",
} satisfies Meta<typeof AvailabilitySchedule>;

export default meta;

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

const availabilityScheduleStory = {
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
} satisfies Meta<typeof AvailabilitySchedule>;

type AvailabilityScheduleStory = StoryObj<
  typeof availabilityScheduleStory & { component: typeof AvailabilitySchedule }
>;

export const Default: AvailabilityScheduleStory = { ...availabilityScheduleStory };
export const Compact: AvailabilityScheduleStory = {
  ...availabilityScheduleStory,
  args: { ...availabilityScheduleStory.args, layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const InvalidWindow: AvailabilityScheduleStory = {
  ...availabilityScheduleStory,
  args: {
    ...availabilityScheduleStory.args,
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
export const WideInNarrowContainer: AvailabilityScheduleStory = {
  ...availabilityScheduleStory,
  args: {
    ...availabilityScheduleStory.args,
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
      <div className="w-full max-w-[320px]">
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

const availabilityDayStates = ["available", "split", "unavailable", "invalid"] as const;

const availabilityDayStory = {
  args: {
    day: "Monday",
    layout: "wide",
    state: "available",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    state: { control: "select", options: availabilityDayStates },
  },
  render: (args) => <SchedulingAvailabilityDay {...args} />,
} satisfies Meta<typeof SchedulingAvailabilityDay>;

type AvailabilityDayStory = StoryObj<
  typeof availabilityDayStory & { component: typeof SchedulingAvailabilityDay }
>;

const windows = (
  <>
    <span className="text-sm text-foreground">09:00 to 12:00</span>
    <span className="text-sm text-foreground">13:00 to 17:00</span>
  </>
);

export const AvailabilityDay: AvailabilityDayStory = {
  ...availabilityDayStory,
  args: { ...availabilityDayStory.args, children: windows, onAddWindow: () => {} },
};

export const AvailabilityDayVariants: AvailabilityDayStory = {
  ...availabilityDayStory,
  render: (args) => (
    <div className="flex w-[650px] max-w-full flex-col gap-s">
      {availabilityDayStates.map((state) => (
        <SchedulingAvailabilityDay key={state} {...args} day="Monday" state={state}>
          {windows}
        </SchedulingAvailabilityDay>
      ))}
    </div>
  ),
};

const timeWindowStory = {
  args: {
    endTime: "17:00",
    onRemove: () => {},
    startTime: "09:00",
    state: "default",
    validationMessage: "End time must be after start time.",
  },
  argTypes: {
    state: { control: "inline-radio", options: ["default", "invalid"] },
  },
  render: (args) => <SchedulingTimeWindow {...args} />,
} satisfies Meta<typeof SchedulingTimeWindow>;

type TimeWindowStory = StoryObj<
  typeof timeWindowStory & { component: typeof SchedulingTimeWindow }
>;

export const TimeWindow: TimeWindowStory = { ...timeWindowStory };

export const EndTimeError: TimeWindowStory = {
  ...timeWindowStory,
  args: { ...timeWindowStory.args, endTime: "08:00", invalidField: "end", state: "invalid" },
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const TimeWindowVariants: TimeWindowStory = {
  ...timeWindowStory,
  render: (args) => (
    <div className="flex w-[420px] max-w-full flex-col gap-md">
      <SchedulingTimeWindow {...args} state="default" />
      <SchedulingTimeWindow {...args} endTime="08:00" state="invalid" />
    </div>
  ),
};

export const AllVariants: StoryObj = {
  render: () => (
    <StoryGallery
      stories={{
        AvailabilityDay,
        AvailabilityDayVariants,
        Compact,
        Default,
        default: meta,
        InvalidWindow,
        TimeWindow,
        TimeWindowVariants,
        WideInNarrowContainer,
      }}
      wide
    />
  ),
};
