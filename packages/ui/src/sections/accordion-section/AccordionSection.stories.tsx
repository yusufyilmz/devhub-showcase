import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { AccordionSection } from "./AccordionSection";

const meta = {
  args: sectionStory("accordion"),
  component: AccordionSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Accordion Section",
} satisfies Meta<typeof AccordionSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("accordion", "compact") };
export const Empty: Story = { args: sectionStory("accordion", "empty") };
