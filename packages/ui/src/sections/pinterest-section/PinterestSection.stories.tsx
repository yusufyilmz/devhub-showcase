import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { PinterestSection } from "./PinterestSection";

const meta = {
  args: sectionStory("pinterest"),
  component: PinterestSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Pinterest Section",
} satisfies Meta<typeof PinterestSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("pinterest", "compact") };
export const Empty: Story = { args: sectionStory("pinterest", "empty") };
