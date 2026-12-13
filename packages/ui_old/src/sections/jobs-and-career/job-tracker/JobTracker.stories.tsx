import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { JobTracker } from "./JobTracker";

const meta = {
  args: {
    description: "Track your own applications and statuses.",
    eyebrow: "Private · owner only",
    lanes: [
      {
        jobs: [{ company: "Cedar Studio", id: "design", title: "Product designer" }],
        label: "Saved",
        status: "saved",
      },
      {
        jobs: [{ company: "Northline Research", id: "research", title: "UX researcher" }],
        label: "Applied",
        status: "applied",
      },
      {
        jobs: [
          {
            company: "Community Design and Public Interest Technology Partnership",
            id: "lead",
            title: "Design lead",
          },
        ],
        label: "Interview",
        status: "interview",
      },
    ],
    title: "Job Tracker",
    view: {
      label: "View",
      privateTracker: "Private tracker",
      publishedListings: "Published listings",
    },
  },
  component: JobTracker,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-job-tracker",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4452",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Jobs And Career/Job Tracker",
} satisfies Meta<typeof JobTracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StatusLanes: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    await expect(
      within(canvas.getByRole("region", { name: "Saved" })).getByText("Product designer"),
    ).toBeVisible();
    await expect(
      within(canvas.getByRole("region", { name: "Applied" })).getByText("UX researcher"),
    ).toBeVisible();
    await expect(
      within(canvas.getByRole("region", { name: "Interview" })).getByText("Design lead"),
    ).toBeVisible();
  },
};

export const StatusLanesPhone: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("Community Design and Public Interest Technology Partnership"),
    ).toBeVisible();
  },
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <JobTracker {...args} />
    </div>
  ),
};

export const EmptyLanes: Story = {
  args: {
    emptyLaneLabel: "No applications yet",
    lanes: [{ jobs: [], label: "Saved", status: "saved" }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No applications yet")).toBeVisible();
    await expect(canvas.queryByRole("list")).toBeNull();
  },
};

export const LinkedListings: Story = {
  args: {
    view: {
      ...meta.args.view,
      publishedListingsHref: "/careers",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Published listings" })).toHaveAttribute(
      "href",
      "/careers",
    );
  },
};
