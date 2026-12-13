import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { CareersSection } from "./CareersSection";

const meta = {
  args: sectionStory("careers"),
  component: CareersSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-careers-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Jobs And Career/Job Listings/Careers Section",
} satisfies Meta<typeof CareersSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("careers", "compact") };

export const OpenRoles: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "careers-openings" },
    },
  },
};
