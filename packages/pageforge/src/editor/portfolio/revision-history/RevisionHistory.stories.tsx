import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { profile } from "@shared/types";

import { RevisionHistory } from "./RevisionHistory";

const meta = {
  component: RevisionHistory,
  title: "PageForge/Portfolio/Revision History/Editor",
} satisfies Meta<typeof RevisionHistory>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  args: {
    load: async () => ({
      currentRevision: 3,
      retention: { count: 20, days: 90 },
      revisions: [{ created_at: "2026-11-03T00:00:00Z", revision: 1 }],
    }),
    onChange: () => {},
    profile,
    read: async (revision) => ({
      createdAt: "2026-11-03T00:00:00Z",
      currentRevision: 3,
      profile: { ...profile, title: "Earlier saved title" },
      revision,
    }),
    revision: 3,
  },
};

export const Loading: StoryObj<typeof meta> = {
  ...Default,
  args: { ...Default.args, load: () => new Promise(() => {}) },
  play: async ({ canvas }) => {
    for (const history of canvas.getAllByRole("region", { name: "Saved revision history" })) {
      await expect(within(history).getByText("Loading saved revisions…")).toBeVisible();
      await expect(
        within(history).getByRole("button", { name: "Inspect revision" }),
      ).toBeDisabled();
    }
  },
  render: (args) => (
    <div className="grid gap-md">
      {[420, 500].map((width) => (
        <div className="max-w-full" key={width} style={{ width }}>
          <RevisionHistory {...args} />
        </div>
      ))}
    </div>
  ),
};
