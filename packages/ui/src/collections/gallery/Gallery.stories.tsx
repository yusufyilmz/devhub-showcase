import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Gallery, type GalleryProps } from "./Gallery";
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

const meta = {
  args: { children: null, layout: "grid" },
  argTypes: {
    layout: { control: "select", options: ["grid", "mosaic", "carousel", "stack"] },
  },
  component: Gallery,
  parameters: { layout: "padded" },
  render: (args) => <GalleryExample {...args} />,
  tags: ["autodocs"],
  title: "UI/Collections/Gallery",
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {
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
export const Mosaic: Story = { args: { layout: "mosaic" } };
export const Carousel: Story = { args: { layout: "carousel" } };
export const Stack: Story = { args: { layout: "stack" } };

export const AllVariants: Story = {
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
