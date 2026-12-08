import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { LegalTextSection } from "./LegalTextSection";

const meta = {
  args: sectionStory("legal-text"),
  component: LegalTextSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Legal Text Section",
} satisfies Meta<typeof LegalTextSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("legal-text", "compact") };
export const Empty: Story = { args: sectionStory("legal-text", "empty") };
