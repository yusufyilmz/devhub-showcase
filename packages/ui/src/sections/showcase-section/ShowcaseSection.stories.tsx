import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ShowcaseSection } from "./ShowcaseSection";

const meta = {
  args: sectionStory("showcase"),
  component: ShowcaseSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Showcase Section",
} satisfies Meta<typeof ShowcaseSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("showcase", "compact") };
export const Empty: Story = { args: sectionStory("showcase", "empty") };
