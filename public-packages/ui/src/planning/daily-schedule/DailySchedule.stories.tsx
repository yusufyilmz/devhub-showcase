import type { Meta, StoryObj } from "@storybook/react-vite";
import { Coffee, Droplet, Dumbbell, Utensils } from "lucide-react";
import { fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { DailySchedule } from "./DailySchedule";
import { SchedulingActivityRow } from "./SchedulingActivityRow";

const meta = {
  component: DailySchedule,
  parameters: { layout: "padded" },
  subcomponents: { SchedulingActivityRow },
  tags: ["autodocs"],
  title: "UI/Planning/Daily Schedule",
} satisfies Meta<typeof DailySchedule>;

export default meta;

const dailyScheduleStory = {
  args: {
    activities: [
      {
        description: "Meal",
        icon: <Coffee />,
        id: "a",
        state: "completed",
        time: "08:00",
        title: "Breakfast",
      },
      {
        description: "Reminder",
        icon: <Droplet />,
        id: "b",
        state: "completed",
        time: "11:30",
        title: "Water",
      },
      {
        description: "Chicken & quinoa bowl",
        icon: <Utensils />,
        id: "c",
        time: "13:00",
        title: "Lunch",
      },
      {
        description: "Lower-body strength",
        icon: <Dumbbell />,
        id: "d",
        time: "18:00",
        title: "Leg workout",
      },
      { description: "Meal", icon: <Utensils />, id: "e", time: "20:00", title: "Dinner" },
    ],
    layout: "wide",
    onAddActivity: () => {},
    onOpenActivity: () => {},
    title: "Daily schedule",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
  },
} satisfies Meta<typeof DailySchedule>;

type DailyScheduleStory = StoryObj<typeof dailyScheduleStory & { component: typeof DailySchedule }>;

export const Default: DailyScheduleStory = { ...dailyScheduleStory };
export const Compact: DailyScheduleStory = {
  ...dailyScheduleStory,
  args: { ...dailyScheduleStory.args, layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const Empty: DailyScheduleStory = {
  ...dailyScheduleStory,
  args: { ...dailyScheduleStory.args, activities: [] },
};

const activityRowStory = {
  args: {
    description: "Chicken & quinoa bowl",
    icon: <Utensils />,
    layout: "wide",
    onOpen: fn(),
    state: "pending",
    time: "13:00",
    title: "Lunch",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    state: { control: "inline-radio", options: ["pending", "completed"] },
  },
  render: (args) => <SchedulingActivityRow {...args} />,
} satisfies Meta<typeof SchedulingActivityRow>;

type ActivityRowStory = StoryObj<
  typeof activityRowStory & { component: typeof SchedulingActivityRow }
>;

export const ActivityRow: ActivityRowStory = { ...activityRowStory };

export const ActivityRowVariants: ActivityRowStory = {
  ...activityRowStory,
  render: (args) => (
    <div className="flex w-[640px] max-w-full flex-col gap-s">
      <SchedulingActivityRow {...args} layout="wide" state="pending" />
      <SchedulingActivityRow {...args} layout="wide" state="completed" />
      <SchedulingActivityRow {...args} layout="compact" state="pending" />
      <SchedulingActivityRow {...args} layout="compact" state="completed" />
    </div>
  ),
};

export const AllVariants: StoryObj = {
  render: () => (
    <StoryGallery
      stories={{ ActivityRow, ActivityRowVariants, Compact, Default, default: meta, Empty }}
      wide
    />
  ),
};
