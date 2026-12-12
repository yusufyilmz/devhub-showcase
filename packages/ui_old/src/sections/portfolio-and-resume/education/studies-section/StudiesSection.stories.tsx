import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { StudiesSection } from "./StudiesSection";

const meta = {
  args: sectionStory("studies"),
  component: StudiesSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-studies-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Portfolio And Resume/Education/Studies Section",
} satisfies Meta<typeof StudiesSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("studies", "compact") };
