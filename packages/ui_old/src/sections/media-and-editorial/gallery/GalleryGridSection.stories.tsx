import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, spyOn, waitFor, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { GalleryGridSection } from "./GalleryGridSection";

const galleryArgs = sectionStory("gallery-grid");
const { section: gallery } = galleryArgs;

const meta = {
  args: galleryArgs,
  component: GalleryGridSection,
  decorators: [
    (Story, { args }) => (
      <PortfolioStoryFrame fullBleed={Boolean(args.editorialLayout)}>
        {args.editorialLayout ? (
          <div className="mx-auto max-w-[90rem] px-3 py-7 min-[48rem]:px-6 min-[48rem]:py-10">
            <Story />
          </div>
        ) : (
          <Story />
        )}
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-gallery-grid-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Gallery/Gallery Grid Section",
} satisfies Meta<typeof GalleryGridSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("gallery-grid", "compact") };

export const Cards: Story = {
  args: { section: { ...gallery, renderer: "cards" } },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(gallery.items.length);
    await expect(canvas.getByRole("heading", { name: "Atlas interface" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Atlas interface" })).toBeVisible();
  },
};

export const Masonry: Story = {
  args: {
    section: { ...gallery, options: { ...gallery.options, columns: 3 }, renderer: "masonry" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("article")).toHaveLength(gallery.items.length);
    await expect(canvas.getByRole("heading", { name: "Form study" })).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Signal cover" })).toBeVisible();
  },
};

export const Carousel: Story = {
  args: { section: { ...gallery, renderer: "carousel" } },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[75.25rem]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole("button", { name: "Previous items" });
    const next = canvas.getByRole("button", { name: "Next items" });
    const list = canvas.getByRole("list");
    const scrollTrack: { scrollBy(options?: ScrollToOptions): void } = list;
    const scrollBy = spyOn(scrollTrack, "scrollBy");

    try {
      await expect(previous).toHaveAttribute("aria-controls", list.id);
      await expect(next).toHaveAttribute("aria-controls", list.id);
      previous.focus();
      await userEvent.tab();
      await expect(next).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await expect(scrollBy.mock.calls[0]?.[0]?.left).toBeGreaterThan(0);

      await userEvent.tab({ shift: true });
      await expect(previous).toHaveFocus();
      await userEvent.keyboard(" ");
      await expect(scrollBy.mock.calls[1]?.[0]?.left).toBeLessThan(0);
    } finally {
      scrollBy.mockRestore();
    }
  },
};

export const Lightbox: Story = {
  args: { section: { ...gallery, items: gallery.items.slice(0, 2), renderer: "gallery" } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const opener = canvas.getByRole("button", { name: "View Atlas interface" });

    opener.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = await body.findByRole("dialog", { name: "Atlas interface" });
    await expect(within(dialog).getByRole("img", { name: "Atlas interface" })).toBeVisible();

    await userEvent.keyboard("{ArrowRight}");
    await expect(dialog).toHaveAccessibleName("Orbit identity");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(opener).toHaveFocus());
  },
};

export const PhotographyMosaic: Story = {
  args: {
    editorialLayout: "photography-mosaic",
    eyebrow: "Photography",
    section: {
      ...gallery,
      items: (
        [
          ["Dunes", new URL("../artwork/gallery-dunes.svg?no-inline", import.meta.url).href],
          ["Portrait", new URL("../artwork/gallery-portrait.svg?no-inline", import.meta.url).href],
          ["Coast", new URL("../artwork/gallery-coast.svg?no-inline", import.meta.url).href],
          ["Forest", new URL("../artwork/gallery-forest.svg?no-inline", import.meta.url).href],
          [
            "City after dusk",
            new URL("../artwork/gallery-city.svg?no-inline", import.meta.url).href,
          ],
        ] as const
      ).map(([title, imageUrl]) => ({ body: "", id: title, imageUrl, title, url: "" })),
      options: {
        description: "A photo essay in five frames, from the last dunes to the city after dusk.",
      },
      title: "Between city and coast",
    },
  },
  globals: { mode: "light" },
  parameters: {
    layout: "fullscreen",
    pageCanvas: true,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Between city and coast" })).toBeVisible();
    const images = canvas.getAllByRole("img");
    await expect(images).toHaveLength(5);
    await expect(images.map((image) => image.getAttribute("alt"))).toEqual([
      "Dunes",
      "Portrait",
      "Coast",
      "Forest",
      "City after dusk",
    ]);
  },
};

const collection = [
  [
    "Ember chair",
    "Wool, steel",
    new URL("../artwork/gallery-chair.svg?no-inline", import.meta.url).href,
  ],
  ["Dome lamp", "Enamel", new URL("../artwork/gallery-lamp.svg?no-inline", import.meta.url).href],
  [
    "Moon study",
    "Brass, glass",
    new URL("../artwork/gallery-moon.svg?no-inline", import.meta.url).href,
  ],
  [
    "Wave vessel",
    "Glazed clay",
    new URL("../artwork/gallery-vase.svg?no-inline", import.meta.url).href,
  ],
  ["Orbit tray", "Lacquer", new URL("../artwork/gallery-tray.svg?no-inline", import.meta.url).href],
  [
    "Studio cup",
    "Stoneware",
    new URL("../artwork/gallery-cup.svg?no-inline", import.meta.url).href,
  ],
] as const;

export const CollectionShowcase: Story = {
  args: {
    editorialLayout: "collection-showcase",
    eyebrow: "Current collection",
    section: {
      ...gallery,
      items: collection.map(([title, material, imageUrl]) => ({
        body: "",
        id: title,
        imageUrl,
        title,
        url: "",
        value: material,
      })),
      options: { description: "Six objects and prints from the studio collection." },
      title: "Objects for everyday rituals",
    },
  },
  globals: { mode: "light" },
  parameters: {
    layout: "fullscreen",
    pageCanvas: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Objects for everyday rituals" }),
    ).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(6);
    await expect(canvas.getByRole("heading", { name: "Ember chair" })).toBeVisible();
    await expect(canvas.getByText("Wool, steel")).toBeVisible();
  },
};

const phone: Story["decorators"] = [
  (Story) => (
    <div className="mx-auto w-full max-w-[375px]">
      <Story />
    </div>
  ),
];

export const PhotographyMosaicPhone: Story = { ...PhotographyMosaic, decorators: phone };
export const CollectionShowcasePhone: Story = { ...CollectionShowcase, decorators: phone };
