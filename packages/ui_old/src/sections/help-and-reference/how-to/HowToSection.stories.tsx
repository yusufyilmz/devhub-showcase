import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { HowToSection, howToScrollOrbitLayout } from "./HowToSection";

const meta = {
  args: sectionStory("how-to"),
  component: HowToSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-how-to-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Help And Reference/How To/How To Section",
} satisfies Meta<typeof HowToSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("how-to", "compact") };

/** The same steps with the opt-in scroll orbit layout: pinned on a wide, tall viewport, a list otherwise. */
export const ScrollOrbit: Story = {
  args: (() => {
    const base = sectionStory("how-to");
    return {
      ...base,
      section: {
        ...base.section,
        options: { ...base.section.options, layout: howToScrollOrbitLayout },
      },
    };
  })(),
};
