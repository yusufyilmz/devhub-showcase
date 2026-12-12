import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TimelineSection } from "./TimelineSection";

const timeline = sectionStory("timeline");
const meta = {
  args: {
    ...timeline,
    eyebrow: "Timeline",
    heading: "original",
    highlightedItemId: timeline.section.items.at(-1)?.id,
  },
  component: TimelineSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[74rem] min-[48rem]:w-[calc(100%-6rem)]">
          <Story />
        </div>
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-timeline-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Portfolio And Resume/Timeline/Timeline Section",
} satisfies Meta<typeof TimelineSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Project milestones" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByText("January 2026", { exact: true })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Launch" })).toBeVisible();
  },
};
export const SharedHeading: Story = { args: { heading: "shared" } };
export const Compact: Story = { args: sectionStory("timeline", "compact") };
