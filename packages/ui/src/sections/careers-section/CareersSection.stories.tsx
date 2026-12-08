import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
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
  tags: ["autodocs"],
  title: "UI/Sections/Careers Section",
} satisfies Meta<typeof CareersSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("careers", "compact") };
export const Empty: Story = { args: sectionStory("careers", "empty") };

export const OpenRoles: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "careers-openings" },
    },
  },
};
