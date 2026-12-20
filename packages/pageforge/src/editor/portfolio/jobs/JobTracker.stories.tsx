import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { JobTracker } from "@mydevstudio/ui/portfolio";

import { inProgress, jobTrackerText } from "./jobs.fixtures";

const meta = {
  args: {
    busy: false,
    groups: {
      applied: inProgress.applications.slice(0, 1),
      interview: inProgress.applications.slice(1),
      saved: inProgress.jobs.slice(0, 1),
    },
    onStatusChange: fn(),
    statuses: ["applied", "interview"],
    text: jobTrackerText,
  },
  component: JobTracker,
} satisfies Meta<typeof JobTracker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("region", { name: "Saved 1" })).toHaveTextContent(
      "Product Designer",
    );
    await expect(canvas.getByRole("region", { name: "Applied 1" })).toHaveTextContent(
      "Frontend Engineer",
    );
    await expect(canvas.getByRole("region", { name: "Interview 1" })).toHaveTextContent(
      "Design Systems Lead",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Mark interview" }));
    await expect(args.onStatusChange).toHaveBeenCalledWith("Frontend Engineer", "interview");
  },
};
export const Empty: Story = {
  args: { groups: { applied: [], interview: [], saved: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText("No jobs yet")).toHaveLength(3);
  },
};
export const Updating: Story = {
  args: { busy: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Mark as applied" })).toBeDisabled();
  },
};
