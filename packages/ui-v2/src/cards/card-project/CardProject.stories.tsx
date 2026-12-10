import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardProject } from "./CardProject";

// Token-coloured placeholders stand in for project photography.
const image = (key: string) => (
  <div className="aspect-video w-full bg-gradient-to-br from-primary/40 to-accent" key={key} />
);

const meta = {
  args: {
    caseStudyHref: "#case-study",
    description: "An editorial collection of landscapes and quiet observations.",
    images: [image("a"), image("b"), image("c")],
    media: "single",
    projectHref: "#project",
    title: "Field photographs",
  },
  component: CardProject,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/CardProject",
} satisfies Meta<typeof CardProject>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleImage: Story = {};
export const Carousel: Story = {
  args: { media: "carousel", showTeam: true, team: "Mina Chen, Sam Lee" },
};
export const NoMedia: Story = { args: { media: "none" } };
export const LinksHidden: Story = { args: { showCaseStudy: false, showProjectLink: false } };
