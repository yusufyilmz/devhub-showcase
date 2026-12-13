import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import type { GalleryProps } from "./Gallery";
import { Gallery } from "./Gallery";
import type { GalleryItemProps } from "./GalleryItem";
import { GalleryItem } from "./GalleryItem";

const works = [
  { image: "atlas-interface", size: "feature", title: "Atlas interface" },
  { image: "orbit-brand", size: "wide", title: "Orbit identity" },
  { image: "form-study", size: "tile", title: "Form study" },
  { image: "signal-cover", size: "tile", title: "Signal cover" },
] as const;

function GalleryExample({
  visibleWorks = works,
  ...args
}: GalleryProps & { visibleWorks?: readonly (typeof works)[number][] }) {
  return (
    <div className={args.layout === "mosaic" ? "mx-auto max-w-[1376px]" : "mx-auto max-w-[1080px]"}>
      <Gallery {...args}>
        {visibleWorks.map((work, index) => (
          <GalleryItem
            href={
              args.layout === "mosaic" || args.layout === "stack" ? `#${work.image}` : undefined
            }
            index={`0${index + 1} / 0${visibleWorks.length}`}
            key={work.title}
            size={args.layout === "mosaic" ? work.size : args.layout === "stack" ? "wide" : "tile"}
            title={work.title}
          >
            {/* biome-ignore lint/performance/noImgElement: same-origin Storybook artwork */}
            <img
              alt=""
              className="absolute inset-0 size-full object-cover"
              src={`/examples/${work.image}.svg`}
            />
          </GalleryItem>
        ))}
      </Gallery>
    </div>
  );
}

const galleryStory = {
  args: { children: null, layout: "grid" },
  argTypes: {
    layout: { control: "select", options: ["grid", "mosaic", "carousel", "stack"] },
  },
  render: (args) => <GalleryExample {...args} />,
} satisfies Meta<typeof Gallery>;

const meta = {
  component: Gallery,
  parameters: { layout: "padded" },
  subcomponents: { GalleryItem },
  tags: ["autodocs"],
  title: "UI/Collections/Gallery",
} satisfies Meta<typeof Gallery>;

export default meta;

type GalleryStory = StoryObj<typeof galleryStory & { component: typeof Gallery }>;

export const Grid: GalleryStory = {
  ...galleryStory,
  play: async ({ canvas }) => {
    const [item] = canvas.getAllByRole("figure");
    if (!item?.parentElement) throw new Error("Missing gallery grid");
    const gallery = item.parentElement;
    const style = getComputedStyle(gallery);
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const gap = Number.parseFloat(style.getPropertyValue("--spacing-lg"));
    await expect(Number.parseFloat(style.gap)).toBeCloseTo(gap * rem);
    await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth + 1);
  },
};

export const Mosaic: GalleryStory = {
  ...galleryStory,
  args: { ...galleryStory.args, layout: "mosaic" },
};

export const Carousel: GalleryStory = {
  ...galleryStory,
  args: { ...galleryStory.args, layout: "carousel" },
};

export const Stack: GalleryStory = {
  ...galleryStory,
  args: { ...galleryStory.args, layout: "stack" },
};

export const AllVariants: GalleryStory = {
  ...galleryStory,
  play: async ({ canvas }) => {
    for (const item of canvas.getAllByRole("figure", { hidden: true })) {
      const slide = item.closest('[data-layout="carousel"]');
      await expect(getComputedStyle(item).boxShadow).toContain(
        slide ? "0px 2px 4px 0px" : "0px 5px 10px 0px",
      );
    }
  },
  render: () => (
    <VariantGallery
      variants={[
        ["Grid", <GalleryExample key="grid" layout="grid" />],
        ["Mosaic", <GalleryExample key="mosaic" layout="mosaic" />],
        [
          "Carousel",
          <GalleryExample key="carousel" label="Work gallery carousel" layout="carousel" />,
        ],
        [
          "Stack",
          <GalleryExample
            className="mx-auto max-w-lg"
            key="stack"
            layout="stack"
            visibleWorks={works.slice(0, 2)}
          />,
        ],
      ]}
      wide
    />
  ),
};

function GalleryItemExample(args: GalleryItemProps) {
  return (
    <GalleryItem {...args}>
      {/* biome-ignore lint/performance/noImgElement: same-origin Storybook artwork */}
      <img
        alt=""
        className="absolute inset-0 size-full object-cover"
        src="/examples/atlas-interface.svg"
      />
    </GalleryItem>
  );
}

const specimenWidths = {
  feature: "max-w-[736px]",
  phone: "max-w-[335px]",
  tile: "max-w-[232px]",
  wide: "max-w-[488px]",
};

const galleryItemStory = {
  args: {
    index: "01 / 04",
    size: "tile",
    title: "Atlas interface",
  },
  argTypes: {
    size: { control: "select", options: ["feature", "wide", "tile", "phone"] },
  },
  render: (args) => (
    <div className={specimenWidths[args.size ?? "tile"]}>
      <GalleryItemExample {...args} />
    </div>
  ),
} satisfies Meta<typeof GalleryItem>;

type GalleryItemStory = StoryObj<typeof galleryItemStory & { component: typeof GalleryItem }>;

export const GalleryItemDefault: GalleryItemStory = {
  ...galleryItemStory,
};

export const GalleryItemWide: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, size: "wide" },
};

export const GalleryItemLinked: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, href: "#atlas" },
};

export const GalleryItemFeature: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, size: "feature" },
};

export const GalleryItemPhone: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, size: "phone" },
};

export const GalleryItemLinkedHover: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, ...GalleryItemLinked.args },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("link", { name: "Atlas interface" }));
  },
};

export const GalleryItemLinkedFocus: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, ...GalleryItemLinked.args },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveFocus();
  },
};

export const GalleryItemFeatureHover: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedHover,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedHover.args, size: "feature" },
};

export const GalleryItemFeatureFocus: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedFocus,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedFocus.args, size: "feature" },
};

export const GalleryItemWideHover: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedHover,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedHover.args, size: "wide" },
};

export const GalleryItemWideFocus: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedFocus,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedFocus.args, size: "wide" },
};

export const GalleryItemPhoneHover: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedHover,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedHover.args, size: "phone" },
};

export const GalleryItemPhoneFocus: GalleryItemStory = {
  ...galleryItemStory,
  ...GalleryItemLinkedFocus,
  args: { ...galleryItemStory.args, ...GalleryItemLinkedFocus.args, size: "phone" },
};

export const GalleryItemLinkedHeading: GalleryItemStory = {
  ...galleryItemStory,
  args: { ...galleryItemStory.args, href: "/examples/atlas-interface.svg", titleAs: "h3" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "Atlas interface" })).toBeVisible();
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveFocus();
  },
};

export const GalleryItemAllVariants: GalleryItemStory = {
  ...galleryItemStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Tile", <GalleryItemExample key="tile" {...galleryItemStory.args} />],
        ["Wide", <GalleryItemExample key="wide" {...galleryItemStory.args} size="wide" />],
        ["Feature", <GalleryItemExample key="feature" {...galleryItemStory.args} size="feature" />],
        ["Phone", <GalleryItemExample key="phone" {...galleryItemStory.args} size="phone" />],
        [
          "Linked heading",
          <GalleryItemExample
            key="linked-heading"
            {...galleryItemStory.args}
            {...GalleryItemLinkedHeading.args}
          />,
        ],
      ]}
    />
  ),
};
