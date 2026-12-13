import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { PropertySection } from "./PropertySection";

const meta = {
  args: sectionStory("property"),
  component: PropertySection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-property-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Commerce And Catalogs/Property Listings/Property Section",
} satisfies Meta<typeof PropertySection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("property", "compact") };

const profile = sectionStory("property");

export const ListingCards: Story = {
  args: {
    ...profile,
    section: {
      ...profile.section,
      items: [
        {
          body: "An open workshop with bench seating and a courtyard.",
          id: "workshop",
          period: "Available January",
          title: "Brick courtyard workshop",
          url: "",
          value: "80 m²",
        },
        {
          body: "A quiet upstairs space with north-facing windows.",
          id: "studio",
          period: "Available now",
          title: "Daylight studio with north-facing windows",
          url: "",
          value: "45 m²",
        },
      ],
      options: { ...profile.section.options, columns: 2 },
      title: "Property listings",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("45 m²")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: /daylight studio/i })).toBeVisible();
  },
};
