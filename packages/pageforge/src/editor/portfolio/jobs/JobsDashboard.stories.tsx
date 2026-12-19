import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { JobsDashboard } from "./JobsDashboard";
import { inProgress } from "./jobs.fixtures";

const meta = {
  args: {
    baseCvUrl: "#cv",
    busy: false,
    cvUrl: (id) => `#cv-${id}`,
    data: {
      applications: [],
      jobs: [],
      linkedInAlerts: null,
      pushPublicKey: null,
      runs: [],
      searches: [],
    },
    feedback: "",
    run: fn(async () => true),
    statuses: ["saved", "applied"],
  },
  component: JobsDashboard,
  id: "pageforge-src-editor-portfolio-jobs-jobsdashboard",
} satisfies Meta<typeof JobsDashboard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Saved" }));
    await expect(canvas.getByText("No saved jobs yet.")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Discover" }));
  },
};

export const Saving: Story = {
  args: { busy: true, feedback: "Saving search…", initialTab: "settings" },
};

export const Tracking: Story = {
  args: { data: inProgress, statuses: ["opened", "applied", "interview"] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { name: "Product Designer" })).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Tracker" }));
    await expect(canvas.getByRole("heading", { name: "Job tracker" })).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Saved 1" })).toHaveTextContent(
      "Product Designer",
    );
  },
};
