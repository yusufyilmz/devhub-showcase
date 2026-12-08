import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { PostsGridSection } from "./PostsGridSection";

const meta = {
  args: sectionStory("posts-grid"),
  component: PostsGridSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Posts Grid Section",
} satisfies Meta<typeof PostsGridSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("posts-grid", "compact") };
export const Empty: Story = { args: sectionStory("posts-grid", "empty") };
