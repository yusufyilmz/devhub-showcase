import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { NewsletterSection } from "./NewsletterSection";

const meta = {
  args: sectionStory("newsletter"),
  component: NewsletterSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Newsletter Section",
} satisfies Meta<typeof NewsletterSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("newsletter", "compact") };
export const Empty: Story = { args: sectionStory("newsletter", "empty") };
