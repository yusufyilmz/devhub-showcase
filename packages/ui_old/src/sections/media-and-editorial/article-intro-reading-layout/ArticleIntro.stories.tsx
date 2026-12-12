import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ArticleIntro } from "./ArticleIntro";

const meta = {
  args: {
    metadata: [
      { id: "author", label: "Written by", value: "Jun Park" },
      { id: "date", label: "Published", value: "8 Dec 2026" },
      { id: "reading-time", label: "Reading time", value: "6 min" },
    ],
    summary: "A quieter way to observe a place, and to remember what made it feel familiar.",
    title: "What we keep when we slow down",
    topic: "Essay",
  },
  component: ArticleIntro,
  id: "ui-old-sections-article-intro",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Media And Editorial/Article Intro Reading Layout/Article Intro",
} satisfies Meta<typeof ArticleIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Phone: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent(
      "What we keep when we slow down",
    );
    await expect(canvas.getByText("6 min", { selector: "dd" })).toBeVisible();
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[20.9375rem]">
      <ArticleIntro {...args} />
    </div>
  ),
};
