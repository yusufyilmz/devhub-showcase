import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ContactInfoSection } from "./ContactInfoSection";

const meta = {
  args: sectionStory("contact-info"),
  component: ContactInfoSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Contact Info Section",
} satisfies Meta<typeof ContactInfoSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("contact-info", "compact") };
export const Empty: Story = { args: sectionStory("contact-info", "empty") };
