import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { AspectRatio } from "./AspectRatio";

const meta = {
  args: { ratio: "16:9" },
  component: AspectRatio,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Aspect Ratio",
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-lg">
      {(["16:9", "4:3", "1:1"] as const).map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <span className="flex size-full items-center justify-center text-sm text-muted-foreground">
            {ratio}
          </span>
        </AspectRatio>
      ))}
    </div>
  ),
};

export const WithMedia: Story = {
  args: {
    children: (
      <div className="flex size-full items-center justify-center bg-card text-foreground">
        Fictional case study preview
      </div>
    ),
    ratio: "4:3",
  },
  render: (args) => (
    <div className="w-full max-w-sm">
      <AspectRatio {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={(
        [
          ["Widescreen · 16:9", "16:9"],
          ["Standard · 4:3", "4:3"],
          ["Square · 1:1", "1:1"],
        ] as const
      ).map(([label, ratio]) => [
        label,
        <AspectRatio key={label} ratio={ratio}>
          {WithMedia.args?.children}
        </AspectRatio>,
      ])}
    />
  ),
};
