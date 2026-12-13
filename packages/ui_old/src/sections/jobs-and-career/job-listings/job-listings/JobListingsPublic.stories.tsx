import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { JobListingsPublic } from "./JobListingsPublic";

const meta = {
  args: {
    description: "Explore a few curated roles.",
    filters: [
      { id: "remote", label: "Remote" },
      { id: "onsite", label: "On site" },
      { id: "hybrid", label: "Hybrid" },
    ],
    listings: [
      {
        application: {
          action: { href: "https://example.com/jobs/designer", label: "View role" },
          state: "open",
        },
        company: "Cedar Studio",
        filterIds: ["remote"],
        id: "designer",
        metadata: ["Remote", "Full time"],
        summary: "Design accessible tools for local teams.",
        title: "Product designer",
      },
      {
        application: { label: "Closed", state: "closed" },
        company: "Cedar Studio",
        filterIds: ["onsite"],
        id: "intern",
        metadata: ["On site", "Part time"],
        summary: "Support the studio’s research and archive.",
        title: "Studio intern",
      },
    ],
    title: "Public job listings",
  },
  component: JobListingsPublic,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-public-job-listings",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4515",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Jobs And Career/Job Listings/Job Listings/Job Listings Public",
} satisfies Meta<typeof JobListingsPublic>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RoleCards: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "View role · Product designer" });
    await expect(link).toHaveAttribute("href", "https://example.com/jobs/designer");
    await expect(canvas.getByText("Closed")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Remote" }));
    await expect(canvas.queryByRole("heading", { name: "Studio intern" })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Hybrid" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("No matching roles.");
    await userEvent.click(canvas.getByRole("button", { name: "All roles" }));
    await expect(canvas.getByRole("heading", { name: "Studio intern" })).toBeVisible();
  },
};

export const RoleCardsPhone: Story = {
  render: (args) => (
    <div style={{ marginInline: "auto", maxWidth: 375 }}>
      <JobListingsPublic {...args} />
    </div>
  ),
};

export const CompactIndex: Story = { args: { layout: "compact-index" } };

export const CompactIndexPhone: Story = {
  args: { layout: "compact-index" },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByText("Design accessible tools for local teams."),
    ).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "View role · Product designer" })).toBeVisible();
    await expect(canvas.getByText("Closed")).toBeVisible();
  },
  render: RoleCardsPhone.render,
};
