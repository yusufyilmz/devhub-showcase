import type { CSSProperties } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { getThemePalette } from "@shared/types";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { PostsGridSection } from "./PostsGridSection";

const postsArgs = sectionStory("posts-grid");
const { section: posts } = postsArgs;
const palette = getThemePalette("paper", "light");
const fieldnotesTheme = {
  "--background": `rgb(${palette.bg})`,
  "--border": `rgb(${palette.border})`,
  "--foreground": `rgb(${palette.text})`,
  "--muted": `rgb(${palette.soft})`,
  "--muted-foreground": `rgb(${palette.muted})`,
} as CSSProperties;

const editorialParameters = {
  layout: "fullscreen",
  pageCanvas: true,
};

const stories = {
  living: {
    body: "Why we linger.",
    id: "long-table",
    imageUrl: new URL("../artwork/posts-table.svg?no-inline", import.meta.url).href,
    title: "The long table.",
    url: "https://example.com/fieldnotes/the-long-table",
    value: "Living",
  },
  places: {
    body: "Notes from a quiet month.",
    id: "room-by-sea",
    imageUrl: new URL("../artwork/posts-sea.svg?no-inline", import.meta.url).href,
    title: "A room by the sea.",
    url: "https://example.com/fieldnotes/a-room-by-the-sea",
    value: "Places",
  },
  words: {
    body: "On noticing the ordinary.",
    id: "paying-attention",
    imageUrl: new URL("../artwork/gallery-forest.svg?no-inline", import.meta.url).href,
    title: "Paying attention.",
    url: "https://example.com/fieldnotes/paying-attention",
    value: "Words",
  },
};

const meta = {
  args: postsArgs,
  component: PostsGridSection,
  decorators: [
    (Story, { args }) => (
      <PortfolioStoryFrame fullBleed={Boolean(args.layout)}>
        {args.layout ? (
          <div className="bg-background text-foreground" style={fieldnotesTheme}>
            <div className="mx-auto w-[calc(100%-2.5rem)] max-w-[80rem] py-[clamp(1.5rem,4vw,3.75rem)] min-[48rem]:w-[calc(100%-6rem)]">
              <Story />
            </div>
          </div>
        ) : (
          <Story />
        )}
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-posts-grid-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Posts Grid/Posts Grid Section",
} satisfies Meta<typeof PostsGridSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Cover Cards",
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole("list", { name: "Recent articles" }));
    await expect(cards.getAllByRole("listitem")).toHaveLength(2);

    const cover = cards.getByRole("img", { name: "Making an archive searchable" });
    const date = cards.getByText("June 2026");
    await expect(cover).toBeVisible();
    await expect(
      Boolean(cover.compareDocumentPosition(date) & Node.DOCUMENT_POSITION_FOLLOWING),
    ).toBe(true);
  },
};

export const Compact: Story = { args: sectionStory("posts-grid", "compact") };

export const List: Story = {
  args: { section: { ...posts, renderer: "list" } },
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole("article");
    if (!first || !second) throw new Error("Expected two articles in the list.");
    await expect(
      within(first).getByRole("heading", { name: "Making an archive searchable" }),
    ).toBeVisible();
    await expect(
      within(second).getByRole("heading", { name: "Designing a festival identity" }),
    ).toBeVisible();
    await expect(second.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      first.getBoundingClientRect().bottom,
    );
  },
};

export const FeaturedArticle: Story = {
  args: {
    eyebrow: "Fieldnotes / Cover story",
    layout: "featured-article",
    section: {
      ...posts,
      items: [
        {
          body: "A kettle on the stove, shifting window light, a table set for one. An essay on the details that make a room our own.",
          id: "cover-story",
          imageUrl: new URL("../artwork/article-window.svg?no-inline", import.meta.url).href,
          title: "Small things, big feelings.",
          url: "https://example.com/fieldnotes/small-things-big-feelings",
        },
      ],
      options: { description: "A field guide to paying attention." },
      title: "Small things, big feelings.",
    },
  },
  globals: { mode: "light" },
  parameters: editorialParameters,
  play: async ({ canvas }) => {
    const cover = canvas.getByRole("img", { name: "Small things, big feelings." });
    const title = canvas.getByRole("heading", { level: 2, name: "Small things, big feelings." });
    await expect(
      Boolean(cover.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING),
    ).toBe(true);
    await expect(canvas.getByRole("link", { name: "Read the cover story" })).toBeVisible();
  },
};

export const IssueIndex: Story = {
  args: {
    layout: "issue-index",
    section: {
      ...posts,
      items: [stories.places, stories.living, stories.words],
      options: { description: "Three stories on place and how we live." },
      title: "Inside this issue",
    },
  },
  globals: { mode: "light" },
  parameters: editorialParameters,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Inside this issue" }),
    ).toBeVisible();
    await expect(
      canvas.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["A room by the sea.", "The long table.", "Paying attention."]);
  },
};

export const FilteredIndex: Story = {
  args: {
    archiveCategories: ["Places", "Words", "Living"],
    eyebrow: "Fieldnotes",
    layout: "filtered-index",
    section: {
      ...posts,
      items: [stories.words, stories.places, stories.living],
      options: { description: "Essays on places, objects and everyday life." },
      title: "Browse the archive",
    },
  },
  globals: { mode: "light" },
  parameters: editorialParameters,
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole("button", { name: "All stories" });
    const places = canvas.getByRole("button", { name: "Places" });
    await expect(all).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getAllByRole("article")).toHaveLength(3);

    all.focus();
    await userEvent.tab();
    await expect(places).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(places).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getAllByRole("article")).toHaveLength(1);
    await expect(
      canvas.getByRole("link", { name: "Read story: A room by the sea." }),
    ).toBeVisible();

    await userEvent.tab({ shift: true });
    await userEvent.keyboard("{Enter}");
    await expect(all).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getAllByRole("article")).toHaveLength(3);
  },
};

const phone: Story["decorators"] = [
  (Story) => (
    <div className="mx-auto w-full max-w-[375px]">
      <Story />
    </div>
  ),
];

export const FeaturedArticlePhone: Story = { ...FeaturedArticle, decorators: phone };
export const IssueIndexPhone: Story = { ...IssueIndex, decorators: phone };
export const FilteredIndexPhone: Story = { ...FilteredIndex, decorators: phone };
