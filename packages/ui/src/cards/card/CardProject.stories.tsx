import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
    (Story, { id }) => (
      <div className={id.endsWith("--all-variants") ? "w-full" : "max-w-sm"}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Card/Card Project",
} satisfies Meta<typeof CardProject>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleImage: Story = {
  args: { headingLevel: 2 },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Field photographs" }),
    ).toBeVisible();
  },
};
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

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Single image", <CardProject key="Single image" {...args} media="single" />],
        [
          "Carousel with team",
          <CardProject key="Carousel with team" {...args} {...Carousel.args} />,
        ],
        ["No media", <CardProject key="No media" {...args} media="none" />],
        [
          "Links hidden",
          <CardProject
            key="Links hidden"
            {...args}
            media="single"
            showCaseStudy={false}
            showProjectLink={false}
          />,
        ],
      ]}
    />
  ),
};
