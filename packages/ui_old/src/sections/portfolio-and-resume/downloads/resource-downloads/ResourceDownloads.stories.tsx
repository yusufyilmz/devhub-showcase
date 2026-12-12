import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { ResourceDownloads } from "./ResourceDownloads";

const briefUrl = new URL("./fixtures/studio-brief.txt?no-inline", import.meta.url).href;

const meta = {
  args: {
    description: "Guides and worksheets to help you prepare your next step.",
    eyebrow: "Resources & downloads",
    note: "Choose a resource to save a copy for later.",
    resources: [
      {
        action: { filename: "studio-brief.txt", href: briefUrl, label: "Download" },
        description: "An outline for a project kickoff.",
        id: "brief",
        metadata: ["TXT", "English"],
        title: "Studio brief",
      },
      {
        description: "Services, working process and what to prepare before we begin.",
        id: "guide",
        title: "Service guide",
      },
      {
        description: "A practical checklist to prepare your team for a focused working session.",
        id: "checklist",
        title: "Workshop checklist",
      },
    ],
    title: "Useful things to take with you",
  },
  component: ResourceDownloads,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-resource-downloads",
  tags: ["autodocs"],
} satisfies Meta<typeof ResourceDownloads>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ResourceLibrary: Story = {
  play: async ({ canvas }) => {
    const action = canvas.getByRole("link", { name: "Download Studio brief" });
    await expect(action).toHaveAttribute("download", "studio-brief.txt");
    await expect(action).toHaveAttribute("href", briefUrl);
    await expect(canvas.getByText("TXT · English")).toBeVisible();
  },
};

export const OptionalDetailsHidden: Story = {
  args: { showActions: false, showMetadata: false },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Studio brief")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await expect(canvas.queryByText("TXT · English")).not.toBeInTheDocument();
  },
};
