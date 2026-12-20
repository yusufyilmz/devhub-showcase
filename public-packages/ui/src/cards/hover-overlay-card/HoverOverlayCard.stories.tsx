import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { RidgeArtwork } from "../../icons/artwork";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { HoverOverlayCard } from "./HoverOverlayCard";

const meta = {
  args: {
    description: "A quiet mountain ridgeline under an open sky.",
    hoverImage: <RidgeArtwork fill="fill-primary" sky="fill-primary/20" />,
    image: <RidgeArtwork fill="fill-muted-foreground/60" sky="fill-muted" />,
    title: "Frames",
  },
  component: HoverOverlayCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Hover Overlay Card",
} satisfies Meta<typeof HoverOverlayCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { args: { state: "hover" } };
export const Single: Story = { args: { media: "single" } };
export const SingleHover: Story = { args: { media: "single", state: "hover" } };
export const AsLink: Story = { args: { href: "#frames" } };

export const MediaModes: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Two images" })).toHaveFocus();
  },
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2">
      <HoverOverlayCard {...args} href="#two-images" media="two" title="Two images" />
      <HoverOverlayCard {...args} href="#single-image" media="single" title="Single image" />
    </div>
  ),
};

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Mountain photography" })).toHaveFocus();
  },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Two images · default",
          <HoverOverlayCard key="Two images · default" {...args} media="two" state="default" />,
        ],
        [
          "Two images · hover",
          <HoverOverlayCard key="Two images · hover" {...args} media="two" state="hover" />,
        ],
        [
          "Single image · default",
          <HoverOverlayCard
            key="Single image · default"
            {...args}
            media="single"
            state="default"
          />,
        ],
        [
          "Single image · hover",
          <HoverOverlayCard key="Single image · hover" {...args} media="single" state="hover" />,
        ],
        [
          "Linked card",
          <HoverOverlayCard
            key="Linked card"
            {...args}
            href="#photography"
            title="Mountain photography"
          />,
        ],
      ]}
    />
  ),
};
