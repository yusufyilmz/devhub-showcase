import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { BlogPost } from "./BlogPost";

const storyUrl = globalThis.location?.href ?? "http://localhost:6006/";

const cover = {
  alt: "Illustrated landscape in soft green and yellow",
  src: new URL("./examples/blog-cover.svg", storyUrl).href,
};

const meta = {
  args: {
    author: {
      bio: "Writes about ordinary mornings.",
      byline: "By Mira Okafor · 6 minutes",
      initials: "MO",
      name: "Mira Okafor",
    },
    blocks: [
      {
        id: "kettle",
        kind: "paragraph",
        text: "The kettle takes four minutes. For most of last year I spent them reading something I would not remember, which is a strange way to spend the only quiet part of a day.",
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
        text: "Outside, nothing has hurried for anyone. The light arrives on the far wall first, then the table, then the cup.",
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
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Blog Post",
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
          alt: "Abstract research illustration",
          id: "research",
          src: new URL("./examples/signal-cover.svg", storyUrl).href,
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
      .getByRole("img", { name: "Abstract research illustration" })
      .closest('[data-slot="carousel-item"]');
    const next = canvas.getByRole("button", { name: "Next cover image" });
    await expect(first).toHaveAttribute("aria-current", "true");
    await waitFor(() => expect(next).toBeEnabled());
    next.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(second).toHaveAttribute("aria-current", "true"));
    await expect(first).not.toHaveAttribute("aria-current");

    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(first).toHaveAttribute("aria-current", "true"));
  },
};
