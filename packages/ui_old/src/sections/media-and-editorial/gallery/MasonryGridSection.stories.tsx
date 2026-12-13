import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { MasonryGridSection } from "./MasonryGridSection";

const artworkUrl = (file: string) =>
  new URL(`./masonry/${file}.svg`, globalThis.location?.href ?? "http://localhost:6006/").href;

function masonryStory(state: "default" | "compact") {
  const args = sectionStory("gallery-grid", state);
  return {
    ...args,
    section: {
      ...args.section,
      items: [
        ...args.section.items,
        {
          body: "A tall print inspired by the contours of a landscape.",
          id: "field-notes",
          imageUrl: artworkUrl("field-notes"),
          title: "Field notes",
          url: "",
        },
        {
          body: "A square study in overlapping shapes.",
          id: "color-study",
          imageUrl: artworkUrl("color-study"),
          title: "Color study",
          url: "",
        },
      ],
      options: { ...args.section.options, description: "Portrait, landscape, and square artwork." },
    },
  };
}

const meta = {
  args: masonryStory("default"),
  component: MasonryGridSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-gallery-grid-section-masonry-grid-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Gallery/Masonry Grid Section",
} satisfies Meta<typeof MasonryGridSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: masonryStory("compact") };
