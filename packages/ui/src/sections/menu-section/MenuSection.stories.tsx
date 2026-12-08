import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { MenuSection } from "./MenuSection";

const meta = {
  args: sectionStory("menu"),
  component: MenuSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Menu Section",
} satisfies Meta<typeof MenuSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("menu", "compact") };
export const Empty: Story = { args: sectionStory("menu", "empty") };
