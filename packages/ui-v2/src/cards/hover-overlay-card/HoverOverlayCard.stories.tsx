import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { HoverOverlayCard } from "./HoverOverlayCard";

const ridge = (fill: string, sky: string) => (
  <svg
    aria-hidden="true"
    className="block size-full"
    preserveAspectRatio="none"
    viewBox="0 0 100 60"
  >
    <rect className={sky} height="60" width="100" />
    <path className={fill} d="M0 60 L20 20 L36 36 L60 22 L100 46 L100 60 Z" />
  </svg>
);

const meta = {
  args: {
    description: "A quiet mountain ridgeline under an open sky.",
    hoverImage: ridge("fill-primary", "fill-primary/20"),
    image: ridge("fill-muted-foreground/60", "fill-muted"),
    title: "Frames",
  },
  component: HoverOverlayCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Hover Overlay Card",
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
