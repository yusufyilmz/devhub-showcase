import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { CustomSection } from "./CustomSection";

const original = sectionStory("custom").section;
const artwork = ["signal-cover", "form-study"];

const meta = {
  args: sectionStory("custom"),
  component: CustomSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-custom-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Structure And Composition/Custom Content/Custom Section",
} satisfies Meta<typeof CustomSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("custom", "compact") };

export const Notebook: Story = {
  args: { section: { ...original, options: { ...original.options, layout: "custom-notebook" } } },
};

export const SpecimenBoard: Story = {
  args: {
    section: {
      ...original,
      items: original.items.map((item, index) => ({
        ...item,
        imageUrl: `/examples/${artwork[index]}.svg`,
      })),
      options: { ...original.options, layout: "custom-specimen-board" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "What I’m reading" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "What I’m testing" })).toBeVisible();
  },
};
