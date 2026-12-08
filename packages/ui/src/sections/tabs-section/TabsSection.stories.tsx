import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { TabsSection } from "./TabsSection";

const meta = {
  args: sectionStory("tabs"),
  component: TabsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Tabs Section",
} satisfies Meta<typeof TabsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("tabs", "compact") };
export const Empty: Story = { args: sectionStory("tabs", "empty") };
