import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { AboutHeroSection } from "./AboutHeroSection";

const meta = {
  args: sectionStory("about-hero"),
  component: AboutHeroSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/About Hero Section",
} satisfies Meta<typeof AboutHeroSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("about-hero", "compact") };
export const Empty: Story = { args: sectionStory("about-hero", "empty") };
