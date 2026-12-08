import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { BlogPageSection } from "./BlogPageSection";

const meta = {
  args: sectionStory("blog-page"),
  component: BlogPageSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Blog Page Section",
} satisfies Meta<typeof BlogPageSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("blog-page", "compact") };
export const Empty: Story = { args: sectionStory("blog-page", "empty") };

export const FeaturedStory: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "blog-featured" },
    },
  },
};
