import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { CalendarWorkspace } from "./CalendarWorkspace";

const meta = {
  args: { accountId: "fixture", googleConfigured: false, initialDate: "2026-12-19" },
  beforeEach: () => {
    const original = window.fetch;
    window.fetch = (url, options) =>
      String(url).startsWith("/studio/calendar/data")
        ? Promise.resolve(
            Response.json({ connection: "disconnected", items: [], tasks: [], warnings: [] }),
          )
        : original(url, options);
    return () => {
      window.fetch = original;
    };
  },
  component: CalendarWorkspace,
  title: "App/Calendar/Calendar Workspace",
} satisfies Meta<typeof CalendarWorkspace>;
export default meta;
type Story = StoryObj<typeof meta>;
export const QuickEdits: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByText("Quick edits"));
    await expect(canvas.getByRole("button", { name: "Quick add" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Fitness agenda" })).toHaveAttribute(
      "href",
      "/studio/fitness",
    );
  },
};
