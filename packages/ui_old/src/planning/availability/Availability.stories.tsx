import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AvailabilityDay,
  AvailabilitySchedule,
  type AvailabilityScheduleValue,
  TimeWindow,
} from "./Availability";

const initial: AvailabilityScheduleValue = {
  Friday: { enabled: false, windows: [] },
  Monday: {
    enabled: true,
    windows: [
      { end: "12:00", start: "09:00" },
      { end: "17:00", start: "13:00" },
    ],
  },
  Tuesday: { enabled: true, windows: [{ end: "17:00", start: "09:00" }] },
};

function WindowExample({ start = "09:00", end = "17:00" }: { start?: string; end?: string }) {
  const [value, setValue] = useState({ end, start });
  return <TimeWindow onChange={setValue} value={value} />;
}

const windowMeta = {
  component: WindowExample,
  tags: ["autodocs"],
  title: "UI Old/Planning/TimeWindow",
} satisfies Meta<typeof WindowExample>;
export default windowMeta;
type WindowStory = StoryObj<typeof windowMeta>;

export const Default: WindowStory = {};
export const Invalid: WindowStory = { args: { end: "08:00", start: "09:00" } };

function DayExample(props: { enabled?: boolean; layout?: "wide" | "compact" }) {
  const [enabled, setEnabled] = useState(props.enabled ?? true);
  const [windows, setWindows] = useState([
    { end: "12:00", start: "09:00" },
    { end: "17:00", start: "13:00" },
  ]);
  return (
    <AvailabilityDay
      day="Monday"
      enabled={enabled}
      layout={props.layout}
      onEnabledChange={setEnabled}
      onWindowsChange={setWindows}
      windows={windows}
    />
  );
}

export const DayRow: StoryObj<typeof DayExample> = {
  args: { enabled: true, layout: "wide" },
  render: (args) => <DayExample {...args} />,
};

export const DayCompact: StoryObj<typeof DayExample> = {
  args: { enabled: true, layout: "compact" },
  render: (args) => <DayExample {...args} />,
};

export const DayUnavailable: StoryObj<typeof DayExample> = {
  args: { enabled: false },
  render: (args) => <DayExample {...args} />,
};

function ScheduleExample() {
  const [value, setValue] = useState(initial);
  return <AvailabilitySchedule onChange={setValue} timezone="Europe/Madrid" value={value} />;
}

export const Schedule: StoryObj<typeof ScheduleExample> = {
  render: () => <ScheduleExample />,
  tags: [],
};
