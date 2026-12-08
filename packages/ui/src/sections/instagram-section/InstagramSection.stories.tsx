import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { InstagramSection } from "./InstagramSection";

const meta = {
  args: sectionStory("instagram"),
  component: InstagramSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Instagram Section",
} satisfies Meta<typeof InstagramSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("instagram", "compact") };
export const Empty: Story = { args: sectionStory("instagram", "empty") };
