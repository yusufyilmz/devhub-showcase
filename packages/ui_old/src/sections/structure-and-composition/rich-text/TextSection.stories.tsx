import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TextSection } from "./TextSection";

const passage = "I start by observing how people use the existing service.";
const closing = "Their workarounds often tell me where a redesign can help.";
const section = {
  ...sectionStory("text").section,
  items: [
    { body: `${passage}\n\n${closing}`, id: "process", title: "Watch the workarounds", url: "" },
  ],
  options: {
    description: "Field notes on designing public services with the people who use them.",
  },
};

const meta = {
  args: { section },
  component: TextSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-text-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Structure And Composition/Rich Text/Text Section",
} satisfies Meta<typeof TextSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("text", "compact") };

export const PullQuote: Story = {
  args: {
    section: {
      ...section,
      items: [
        { body: passage, id: "process", title: "Watch the workarounds", url: "" },
        { body: closing, id: "quote", title: "Pull quote", url: "" },
      ],
      options: { ...section.options, layout: "text-pull-quote" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("blockquote")).toHaveTextContent(closing);
    await expect(canvas.getByText(passage)).toBeVisible();
  },
};
