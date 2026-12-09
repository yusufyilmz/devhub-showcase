import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { BlogPageSection } from "./BlogPageSection";

const meta = {
  args: sectionStory("blog-page"),
  component: BlogPageSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Blog Page Section",
} satisfies Meta<typeof BlogPageSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("blog-page", "compact") };
export const Empty: Story = { args: sectionStory("blog-page", "empty") };

export const FeaturedStory: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "blog-featured" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Studio journal" })).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Designing for a slower web" }),
    ).toBeVisible();
    const archive = within(canvas.getByRole("region", { name: "Earlier stories" }));
    await expect(archive.getByRole("heading", { level: 3, name: "Earlier stories" })).toBeVisible();
    await expect(
      archive.getByRole("heading", { level: 4, name: "Making an archive searchable" }),
    ).toBeVisible();
    await expect(archive.getAllByRole("listitem")).toHaveLength(2);
  },
};
