import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { Day } from "@internal/lib/services/fitness";

import { FitnessWorkspace } from "./FitnessWorkspace";

const day: Day = {
  activities: [
    {
      completed: false,
      id: "meal",
      items: [{ checked: false, id: "bowl", title: "Oats" }],
      kind: "meal",
      sets: [],
      time: "08:30",
      title: "Breakfast",
    },
  ],
  date: "2026-12-19",
  enabled: false,
  notices: [],
  reminders: [],
  revision: 4,
  timezone: "Europe/Madrid",
};
const meta = {
  args: { accountId: "fixture", request: async (_url, _options) => Response.json(day) },
  component: FitnessWorkspace,
  title: "App/Fitness/Fitness Workspace",
} satisfies Meta<typeof FitnessWorkspace>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Reminder: Story = {
  args: {
    request: async (_url, options) =>
      Response.json(
        options?.method === "POST"
          ? {
              ...day,
              enabled: true,
              notices: [{ id: "meal", time: "08:30", title: "Breakfast" }],
              revision: 5,
            }
          : day,
      ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByText("Reminders"));
    await userEvent.click(canvas.getByRole("switch", { name: "Fitness reminders" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save reminders" }));
    await expect(await canvas.findByText("Changes saved.")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Notifications, 1 unread" })).toBeVisible();
  },
};
export const Offline: Story = {
  args: { request: async () => Response.json(null, { status: 503 }) },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("alert")).toBeVisible();
  },
};
