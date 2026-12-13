import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { HeadingSection } from "./HeadingSection";

const meta = {
  args: {
    section: {
      ...sectionStory("heading").section,
      options: {
        alignment: "left",
        description: "Research tools, identities, and editorial experiments.",
      },
    },
  },
  component: HeadingSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-heading-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Structure And Composition/Heading/Heading Section",
} satisfies Meta<typeof HeadingSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Selected work, 2024–2026",
    );
  },
};
export const Compact: Story = { args: sectionStory("heading", "compact") };
