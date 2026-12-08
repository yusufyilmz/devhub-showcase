import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { GalleryGridSection } from "./GalleryGridSection";

const meta = {
  args: sectionStory("gallery-grid"),
  component: GalleryGridSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Gallery Grid Section",
} satisfies Meta<typeof GalleryGridSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("gallery-grid", "compact") };
export const Empty: Story = { args: sectionStory("gallery-grid", "empty") };
export const Lightbox: Story = {
  args: {
    section: {
      ...sectionStory("gallery-grid").section,
      items: [
        {
          body: "A fictional gallery example.",
          id: "gallery-one",
          imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
          title: "Mountain study",
          url: "",
        },
        {
          body: "Select a thumbnail to explore.",
          id: "gallery-two",
          imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
          title: "Landscape study",
          url: "",
        },
      ],
    },
  },
};
