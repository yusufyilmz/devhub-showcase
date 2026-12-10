import type { Meta, StoryObj } from "@storybook/react-vite";

import { cardStoryImages } from "../story-images";
import { CardProject } from "./CardProject";

const image = (src: string, alt: string) => (
  // biome-ignore lint/performance/noImgElement: stories use inline artwork.
  <img alt={alt} key={alt} src={src} />
);

const meta = {
  args: {
    caseStudyHref: "#case-study",
    description: "An editorial collection of landscapes and quiet observations.",
    images: [
      image(cardStoryImages.morning, "Morning ridge"),
      image(cardStoryImages.evening, "Evening ridge"),
      image(cardStoryImages.noon, "Midday ridge"),
    ],
    media: "single",
    projectHref: "#project",
    title: "Field photographs",
  },
  component: CardProject,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Card Project",
} satisfies Meta<typeof CardProject>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleImage: Story = {};
export const Carousel: Story = {
  args: {
    avatars: [{ initials: "MC" }, { initials: "SL" }],
    media: "carousel",
    showTeam: true,
    team: "Mina Chen, Sam Lee",
  },
};
export const NoMedia: Story = { args: { media: "none" } };
export const LinksHidden: Story = { args: { showCaseStudy: false, showProjectLink: false } };
