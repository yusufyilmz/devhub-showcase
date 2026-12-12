import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ArticleContentSection } from "./ArticleContentSection";

const meta = {
  args: {
    author: {
      bio: "Writes about ordinary mornings.",
      byline: "By Mira Okafor · 6 minutes",
      bylineImageSrc: new URL("../artwork/article-avatar.png?no-inline", import.meta.url).href,
      initials: "MO",
      name: "Mira Okafor",
      portraitSrc: new URL("../artwork/article-portrait.svg?no-inline", import.meta.url).href,
    },
    blocks: [
      {
        id: "first-paragraph",
        kind: "paragraph",
        text: "The kettle takes four minutes. For most of last year I spent them reading something I would not remember, which is a strange way to spend the only quiet part of a day.",
      },
      {
        id: "second-paragraph",
        kind: "paragraph",
        text: "This winter I tried standing still instead. The window does more than I had given it credit for: the light arrives on the far wall first, then the table, then the cup.",
      },
      {
        id: "pull-quote",
        kind: "pull-quote",
        text: "Attention is not a mood you wait for. It is a chair you sit in.",
      },
      { id: "garden", kind: "heading", text: "What the garden keeps" },
      {
        id: "third-paragraph",
        kind: "paragraph",
        text: "Outside, nothing has hurried for anyone. A neighbour once told me she learned more from one fig tree watched for a year than from a shelf of books about patience.",
      },
    ],
    cover: {
      alt: "An illustrated view through a window over a field",
      src: new URL("../artwork/article-window.svg?no-inline", import.meta.url).href,
    },
    eyebrow: "Words · Issue 07",
    summary: "On kettles, window light, and the ten quiet minutes before anyone else is awake.",
    title: "The art of paying attention",
  },
  component: ArticleContentSection,
  id: "ui-old-sections-article-content",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Media And Editorial/Article Content/Article Content Section",
} satisfies Meta<typeof ArticleContentSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReadingColumn: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("article", { name: "The art of paying attention" }),
    ).toBeVisible();
    await expect(canvas.getByText("By Mira Okafor · 6 minutes")).toBeVisible();
    await expect(
      canvas.getByRole("img", { name: "An illustrated view through a window over a field" }),
    ).toBeVisible();
    await expect(canvas.getByRole("blockquote")).toHaveTextContent("Attention is not a mood");
    await expect(
      canvas.getByRole("heading", { level: 3, name: "What the garden keeps" }),
    ).toBeVisible();
  },
};

export const WithoutByline: Story = {
  args: { author: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("blockquote")).toBeVisible();
    await expect(canvas.queryByText("By Mira Okafor · 6 minutes")).not.toBeInTheDocument();
  },
};

export const ReadingColumnPhone: Story = {
  ...ReadingColumn,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[375px]">
        <Story />
      </div>
    ),
  ],
};
