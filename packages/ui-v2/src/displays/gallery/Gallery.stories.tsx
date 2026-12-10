import type { Meta, StoryObj } from "@storybook/react-vite";

import { Gallery } from "./Gallery";
import { GalleryItem } from "./GalleryItem";

const works = [
  { image: "atlas-interface", size: "feature", title: "Atlas interface" },
  { image: "orbit-brand", size: "wide", title: "Orbit identity" },
  { image: "form-study", size: "tile", title: "Form study" },
  { image: "signal-cover", size: "tile", title: "Signal cover" },
] as const;

const meta = {
  args: { children: null, layout: "grid" },
  argTypes: {
    layout: { control: "select", options: ["grid", "mosaic", "carousel", "stack"] },
  },
  component: Gallery,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="mx-auto max-w-5xl">
      <Gallery {...args}>
        {works.map((work, index) => (
          <GalleryItem
            href={
              args.layout === "mosaic" || args.layout === "stack" ? `#${work.image}` : undefined
            }
            index={`0${index + 1} / 04`}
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
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Gallery",
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {};
export const Mosaic: Story = { args: { layout: "mosaic" } };
export const Carousel: Story = { args: { layout: "carousel" } };
export const Stack: Story = { args: { layout: "stack" } };
