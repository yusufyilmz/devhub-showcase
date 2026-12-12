import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { AccordionSection } from "./AccordionSection";

const section = {
  ...sectionStory("accordion").section,
  items: [
    {
      body: "Readers started with a subject, not a report title. Interviews showed where the old index lost them.",
      id: "research",
      title: "Research",
      url: "",
    },
    {
      body: "We grouped reports by topic and tested the new labels before building the searchable archive.",
      id: "prototype",
      title: "Prototype",
      url: "",
    },
  ],
  options: { description: "The research and design decisions behind a public collection." },
  title: "Behind the Atlas archive",
};

const meta = {
  args: { eyebrow: "Process notes", section },
  component: AccordionSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-accordion-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Structure And Composition/Accordion Section",
} satisfies Meta<typeof AccordionSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: { defaultExpandedItemId: "research" },
  play: async ({ canvas, userEvent }) => {
    const research = canvas.getByRole("button", { name: "Research" });
    const prototype = canvas.getByRole("button", { name: "Prototype" });
    await expect(research).toHaveAttribute("aria-expanded", "true");
    await userEvent.tab();
    await expect(research).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(prototype).toHaveFocus();
    await expect(prototype).toHaveAttribute("aria-expanded", "true");
    await expect(research).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(prototype).toHaveAttribute("aria-expanded", "false");
  },
};

export const Prototype: Story = { args: { defaultExpandedItemId: "prototype" } };
export const Closed: Story = {};
export const Compact: Story = { args: sectionStory("accordion", "compact") };
