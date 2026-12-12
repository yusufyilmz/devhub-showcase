import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { GalleryItem, type GalleryItemProps } from "./GalleryItem";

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

const meta = {
  args: {
    index: "01 / 04",
    size: "tile",
    title: "Atlas interface",
  },
  argTypes: {
    size: { control: "select", options: ["feature", "wide", "tile", "phone"] },
  },
  component: GalleryItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className={specimenWidths[args.size ?? "tile"]}>
      <GalleryItemExample {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Collections/Gallery/Gallery Item",
} satisfies Meta<typeof GalleryItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Wide: Story = { args: { size: "wide" } };
export const Linked: Story = { args: { href: "#atlas" } };

export const Feature: Story = { args: { size: "feature" } };
export const Phone: Story = { args: { size: "phone" } };

export const LinkedHover: Story = {
  args: Linked.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("link", { name: "Atlas interface" }));
  },
};

export const LinkedFocus: Story = {
  args: Linked.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveFocus();
  },
};

export const FeatureHover: Story = {
  ...LinkedHover,
  args: { ...LinkedHover.args, size: "feature" },
};

export const FeatureFocus: Story = {
  ...LinkedFocus,
  args: { ...LinkedFocus.args, size: "feature" },
};

export const WideHover: Story = {
  ...LinkedHover,
  args: { ...LinkedHover.args, size: "wide" },
};

export const WideFocus: Story = {
  ...LinkedFocus,
  args: { ...LinkedFocus.args, size: "wide" },
};

export const PhoneHover: Story = {
  ...LinkedHover,
  args: { ...LinkedHover.args, size: "phone" },
};

export const PhoneFocus: Story = {
  ...LinkedFocus,
  args: { ...LinkedFocus.args, size: "phone" },
};

export const LinkedHeading: Story = {
  args: { href: "/examples/atlas-interface.svg", titleAs: "h3" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "Atlas interface" })).toBeVisible();
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveFocus();
  },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Tile", <GalleryItemExample key="tile" {...meta.args} />],
        ["Wide", <GalleryItemExample key="wide" {...meta.args} size="wide" />],
        ["Feature", <GalleryItemExample key="feature" {...meta.args} size="feature" />],
        ["Phone", <GalleryItemExample key="phone" {...meta.args} size="phone" />],
        [
          "Linked heading",
          <GalleryItemExample key="linked-heading" {...meta.args} {...LinkedHeading.args} />,
        ],
      ]}
    />
  ),
};
