import type { Meta, StoryObj } from "@storybook/react-vite";

import { Gallery } from "./Gallery";
import { GalleryItem } from "./GalleryItem";

const works = [
  { index: "01 / 04", size: "feature", title: "Atlas interface" },
  { index: "02 / 04", size: "tile", title: "Shop vase" },
  { index: "03 / 04", size: "wide", title: "Services" },
  { index: "04 / 04", size: "tile", title: "Journal" },
] as const;

function Media({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-muted text-sm text-muted-foreground">
      {label}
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
  render: (args) => (
    <div className="mx-auto max-w-5xl">
      <Gallery {...args}>
        {works.map((work) => (
          <GalleryItem index={work.index} key={work.title} size={work.size} title={work.title}>
            <Media label={work.title} />
          </GalleryItem>
        ))}
      </Gallery>
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/Gallery",
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {};
export const Mosaic: Story = { args: { layout: "mosaic" } };
export const Carousel: Story = { args: { layout: "carousel" } };
export const Stack: Story = { args: { layout: "stack" } };
