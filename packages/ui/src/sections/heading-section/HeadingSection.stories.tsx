import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { HeadingSection } from "./HeadingSection";

const meta = {
  args: sectionStory("heading"),
  component: HeadingSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Heading Section",
} satisfies Meta<typeof HeadingSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("heading", "compact") };
export const Empty: Story = { args: sectionStory("heading", "empty") };
