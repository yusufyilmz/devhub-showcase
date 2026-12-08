import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { SocialLinksSection } from "./SocialLinksSection";

const meta = {
  args: sectionStory("social-links"),
  component: SocialLinksSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Social Links Section",
} satisfies Meta<typeof SocialLinksSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("social-links", "compact") };
export const Empty: Story = { args: sectionStory("social-links", "empty") };
