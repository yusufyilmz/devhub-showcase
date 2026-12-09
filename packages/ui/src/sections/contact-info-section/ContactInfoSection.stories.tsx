import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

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
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Contact details" })).toBeVisible();
    await expect(canvas.getByText("hello@example.com")).toBeVisible();
    await expect(canvas.getByText("Barcelona, Spain")).toBeVisible();
  },
};
export const Compact: Story = { args: sectionStory("contact-info", "compact") };
export const Empty: Story = { args: sectionStory("contact-info", "empty") };
