import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { CalendarLinkSection } from "./CalendarLinkSection";

const meta = {
  args: sectionStory("calendar-link"),
  component: CalendarLinkSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Calendar Link Section",
} satisfies Meta<typeof CalendarLinkSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("calendar-link", "compact") };
export const Empty: Story = { args: sectionStory("calendar-link", "empty") };
