import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { HowToSection } from "./HowToSection";

const meta = {
  args: sectionStory("how-to"),
  component: HowToSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/How To Section",
} satisfies Meta<typeof HowToSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("how-to", "compact") };
export const Empty: Story = { args: sectionStory("how-to", "empty") };
