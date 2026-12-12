import type { Meta, StoryObj } from "@storybook/react-vite";

import { Agenda, DailySchedule } from "./Schedule";

const activities = [
  { description: "Chicken & quinoa bowl", id: "1", time: "13:00", title: "Lunch" },
  { completed: true, description: "Walk around the park", id: "2", time: "17:30", title: "Walk" },
];

const entries = [
  {
    detail: "Project Atlas · Studio",
    id: "1",
    state: "pending" as const,
    time: "09:00",
    title: "Design review",
  },
  { detail: "Client", id: "2", state: "completed" as const, time: "11:00", title: "Client call" },
];

const dailyMeta = {
  args: { activities, date: "Wednesday, 9 December", title: "Today" },
  component: DailySchedule,
  tags: ["autodocs"],
  title: "UI Old/Planning/DailySchedule",
} satisfies Meta<typeof DailySchedule>;
export default dailyMeta;
type DailyStory = StoryObj<typeof dailyMeta>;

export const Populated: DailyStory = {};
export const Empty: DailyStory = { args: { activities: [] } };
export const Compact: DailyStory = { args: { layout: "compact" } };

const agendaMeta = {
  args: { date: "Wednesday, 9 December", entries, timezone: "Europe/Madrid" },
  component: Agenda,
  tags: ["autodocs"],
  title: "UI Old/Planning/Agenda",
} satisfies Meta<typeof Agenda>;
export const AgendaPopulated: StoryObj<typeof agendaMeta> = {
  ...agendaMeta,
  args: agendaMeta.args,
};
