import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { FAQSection } from "./FAQSection";

const meta = {
  args: sectionStory("faq"),
  component: FAQSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-faq-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Help And Reference/FAQ/FAQ Section",
} satisfies Meta<typeof FAQSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("faq", "compact") };

export const CenteredQuestions: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "faq-stacked" },
    },
  },
};

export const QuestionsOnTheLeft: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "faq-reversed" },
    },
  },
};
