import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { BlogPost } from "./BlogPost";

const cover = {
  alt: "An illustrated view through a window over a field",
  src: new URL("../artwork/article-window.svg?no-inline", import.meta.url).href,
};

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
        id: "kettle",
        kind: "paragraph",
        text: "The kettle takes four minutes. For most of last year I spent them reading something I would not remember, which is a strange way to spend the only quiet part of a day.",
      },
      {
        id: "light",
        kind: "paragraph",
        text: "This winter I tried standing still instead. The window does more than I had given it credit for: the light arrives on the far wall first, then the table, then the cup.",
      },
      {
        id: "attention",
        kind: "pull-quote",
        text: "Attention is not a mood you wait for. It is a chair you sit in.",
      },
      { id: "garden", kind: "heading", text: "What the garden keeps" },
      {
        id: "morning",
        kind: "paragraph",
        text: "Outside, nothing has hurried for anyone. A neighbour once told me she learned more from one fig tree watched for a year than from a shelf of books about patience.",
      },
    ],
    item: {
      body: "",
      id: "attention",
      title: "The art of paying attention",
      url: "",
      value: "Words · Issue 07",
    },
    summary: "On kettles, window light, and the ten quiet minutes before anyone else is awake.",
  },
  component: BlogPost,
  globals: { brand: "platform", mode: "dark" },
  id: "ui-old-sections-blog-post",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Media And Editorial/Blog Post",
} satisfies Meta<typeof BlogPost>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: { cover: { ...cover, kind: "image" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: cover.alt })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent(
      "The art of paying attention",
    );
    await expect(canvas.getByRole("blockquote")).toHaveTextContent("Attention is not a mood");
  },
};

export const Video: Story = {
  args: {
    cover: {
      kind: "video",
      poster: cover,
      src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Play cover video" })).toBeEnabled();
  },
};

export const Carousel: Story = {
  args: {
    cover: {
      images: [
        { ...cover, id: "issue" },
        {
          alt: "Illustrated coast",
          id: "research",
          src: new URL("../artwork/blog-coast.svg?no-inline", import.meta.url).href,
        },
        {
          alt: "Illustrated forest",
          id: "forest",
          src: new URL("../artwork/blog-forest.svg?no-inline", import.meta.url).href,
        },
      ],
      kind: "carousel",
    },
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas
      .getByRole("img", { name: cover.alt })
      .closest('[data-slot="carousel-item"]');
    const second = canvas
      .getByRole("img", { name: "Illustrated coast" })
      .closest('[data-slot="carousel-item"]');
    const next = canvas.getByRole("button", { name: "Next cover image" });
    await expect(first).toHaveAttribute("aria-current", "true");
    await expect(canvas.getByText("01 / 03")).toBeVisible();
    await waitFor(() => expect(next).toBeEnabled());
    next.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(second).toHaveAttribute("aria-current", "true"));
    await expect(first).not.toHaveAttribute("aria-current");
    await expect(canvas.getByText("02 / 03")).toBeVisible();

    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(first).toHaveAttribute("aria-current", "true"));
  },
};

const phone: Story["decorators"] = [
  (Story) => (
    <div className="mx-auto w-full max-w-[375px]">
      <Story />
    </div>
  ),
];

export const ImagePhone: Story = { ...Image, decorators: phone };
export const VideoPhone: Story = { ...Video, decorators: phone };
export const CarouselPhone: Story = { ...Carousel, decorators: phone };
export const HiddenCover: Story = {
  args: { cover: { ...cover, kind: "image" }, showCover: false },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img", { name: cover.alt })).not.toBeInTheDocument();
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
  },
};
