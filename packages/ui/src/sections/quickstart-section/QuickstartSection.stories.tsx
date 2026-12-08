import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { QuickstartSection } from "./QuickstartSection";

const meta = {
  args: sectionStory("quickstart"),
  component: QuickstartSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Quickstart Section",
} satisfies Meta<typeof QuickstartSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("quickstart", "compact") };
export const Empty: Story = { args: sectionStory("quickstart", "empty") };
