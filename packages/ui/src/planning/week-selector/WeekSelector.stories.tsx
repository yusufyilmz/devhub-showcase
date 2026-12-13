import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { figmaDesign } from "../../story-helpers/figmaDesign";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { longDay } from "../event-calendar/dates";
import { WeekDay } from "./WeekDay";
import { WeekSelector, type WeekSelectorProps } from "./WeekSelector";

const meta = {
  component: WeekSelector,
  parameters: { design: figmaDesign("1946:1491"), layout: "fullscreen", pageCanvas: true },
  subcomponents: { WeekDay },
  tags: ["autodocs"],
  title: "UI/Planning/Week Selector",
} satisfies Meta<typeof WeekSelector>;

export default meta;

const days = [
  { date: "7", plan: "2 events", weekday: "Mon" },
  { date: "8", plan: "1 event", weekday: "Tue" },
  { date: "9", plan: "3 events", weekday: "Wed" },
  { date: "10", plan: "No events", weekday: "Thu" },
  { date: "11", plan: "2 events", weekday: "Fri" },
  { date: "12", plan: "1 event", weekday: "Sat" },
  { date: "13", plan: "No events", weekday: "Sun" },
];

function InteractiveWeek(args: WeekSelectorProps) {
  const [picked, setPicked] = useState<number>();
  const day = picked === undefined ? undefined : args.days[picked];
  return (
    <WeekSelector
      {...args}
      description={day ? day.plan : args.description}
      onSelect={(index) => {
        args.onSelect?.(index);
        setPicked(index);
      }}
      selectedIndex={picked ?? args.selectedIndex}
      title={day ? longDay(`2026-12-${day.date.padStart(2, "0")}`) : args.title}
    />
  );
}

const weekSelectorStory = {
  args: {
    days,
    description: "1 event",
    eyebrow: "This week",
    selectedIndex: 1,
    size: "wide",
    title: "Tuesday, 8 December",
  },
  argTypes: {
    selectedIndex: { control: { max: 6, min: 0, type: "number" } },
    size: { control: "inline-radio", options: ["wide", "compact"] },
  },
  render: (args) => <InteractiveWeek key={args.selectedIndex} {...args} />,
} satisfies Meta<typeof WeekSelector>;

type WeekSelectorStory = StoryObj<typeof weekSelectorStory & { component: typeof WeekSelector }>;

export const Default: WeekSelectorStory = { ...weekSelectorStory };

export const Compact: WeekSelectorStory = {
  ...weekSelectorStory,
  args: { ...weekSelectorStory.args, size: "compact" },
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const AllVariants: WeekSelectorStory = {
  ...weekSelectorStory,
  parameters: { layout: "padded", pageCanvas: false },
  render: (args) => (
    <VariantGallery
      variants={(["wide", "compact"] as const).flatMap((size) =>
        days.map((day, selectedIndex) => {
          const date = `2026-12-${day.date.padStart(2, "0")}`;
          const label = `${size} · ${day.weekday}`;
          return [
            label,
            <div className={size === "compact" ? "w-full max-w-[375px]" : undefined} key={label}>
              <InteractiveWeek
                {...args}
                description={day.plan}
                selectedIndex={selectedIndex}
                size={size}
                title={longDay(date)}
              />
            </div>,
          ] as const;
        }),
      )}
      wide
    />
  ),
};

export const KeyboardSelection: WeekSelectorStory = {
  ...weekSelectorStory,
  play: async ({ canvas, userEvent }) => {
    const day = canvas.getByRole("button", { name: "Wed 9, 3 events" });
    day.focus();
    await userEvent.keyboard("{Enter}");
    await expect(day).toHaveFocus();
    await waitFor(() => expect(day).toHaveAttribute("aria-pressed", "true"));
    await expect(canvas.getByRole("heading", { name: "Wednesday, 9 December" })).toBeVisible();
  },
};

const weekDayStory = {
  args: { date: "8", plan: "1 event", selected: false, size: "wide", weekday: "Tue" },
  argTypes: {
    selected: { control: "boolean" },
    size: { control: "inline-radio", options: ["wide", "compact"] },
  },
  parameters: { design: figmaDesign("1946:963") },
  render: (args) => <WeekDay {...args} />,
} satisfies Meta<typeof WeekDay>;

type WeekDayStory = StoryObj<typeof weekDayStory & { component: typeof WeekDay }>;

export const WeekDayDefault: WeekDayStory = { ...weekDayStory };

export const WeekDaySelected: WeekDayStory = {
  ...weekDayStory,
  args: { ...weekDayStory.args, selected: true },
};

export const WeekDayCompact: WeekDayStory = {
  ...weekDayStory,
  args: { ...weekDayStory.args, size: "compact" },
};

export const WeekDayCompactSelected: WeekDayStory = {
  ...weekDayStory,
  args: { ...weekDayStory.args, selected: true, size: "compact" },
};
