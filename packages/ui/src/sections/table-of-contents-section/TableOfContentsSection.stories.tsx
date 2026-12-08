import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { TableOfContentsSection } from "./TableOfContentsSection";

const meta = {
  args: sectionStory("table-of-contents"),
  component: TableOfContentsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Table Of Contents Section",
} satisfies Meta<typeof TableOfContentsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("table-of-contents", "compact") };
export const Empty: Story = { args: sectionStory("table-of-contents", "empty") };
