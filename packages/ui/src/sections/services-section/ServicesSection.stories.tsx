import { PortfolioStoryFrame } from "@fixtures/portfolio-story-frame";
import { sectionStory } from "@fixtures/section-story";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { ServicesSection } from "./ServicesSection";

const meta = {
  args: sectionStory("services"),
  component: ServicesSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Services Section",
} satisfies Meta<typeof ServicesSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("services", "compact") };
export const Empty: Story = { args: sectionStory("services", "empty") };
export const Editorial: Story = {
  args: {
    ...meta.args,
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "services-editorial" },
    },
  },
};
