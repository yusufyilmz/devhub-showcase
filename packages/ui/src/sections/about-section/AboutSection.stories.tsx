import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { AboutSection } from "./AboutSection";

const meta = {
  args: sectionStory("about"),
  component: AboutSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/About Section",
} satisfies Meta<typeof AboutSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("about", "compact") };
export const Empty: Story = { args: sectionStory("about", "empty") };

export const EditorialProfile: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "about-editorial" },
    },
  },
};
