import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { DashboardSection } from "./DashboardSection";

const meta = {
  args: sectionStory("dashboard"),
  component: DashboardSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-dashboard-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Tasks And Productivity/Dashboard Summary/Dashboard Section",
} satisfies Meta<typeof DashboardSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("dashboard", "compact") };
