import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VideoPlayer } from "../../displays/video-player/VideoPlayer";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ReviewTimeline } from "../timeline/Timeline.examples";
import { ContentCarousel } from "./ContentCarousel";

const tile = (name: string) => (
  // biome-ignore lint/performance/noImgElement: same-origin Storybook artwork
  <img alt="" className="size-full object-cover" src={`/examples/${name}.svg`} />
);

const items = [
  { content: tile("atlas-interface"), id: "atlas", title: "Atlas interface" },
  { content: tile("orbit-brand"), id: "editorial", title: "Editorial direction" },
  { content: tile("form-study"), id: "shared", title: "A shared design language" },
  { content: tile("signal-cover"), id: "quiet", title: "A quieter workspace" },
];

const meta = {
  args: {
    items,
    label: "Selected work",
  },
  component: ContentCarousel,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentCarousel {...args} />
    </div>
  ),
  title: "UI/Collections/Carousel/Content Carousel",
} satisfies Meta<typeof ContentCarousel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutControls: Story = {
  args: { showControls: false },
};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <ContentCarousel {...args} />
    </div>
  ),
};

const reviewItems = items.map((item, index) => ({
  ...item,
  href: `/examples/${["atlas-interface", "orbit-brand", "form-study", "signal-cover"][index]}.svg`,
}));

export const CompactReview: Story = {
  globals: { mode: "light", motion: "reduced", spacing: "compact" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("link", { name: "Atlas interface" })).toHaveAttribute(
      "href",
      "/examples/atlas-interface.svg",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
    await expect(canvas.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Previous slide" }));
  },
  render: () => (
    <div className="grid w-full max-w-[320px] gap-sm">
      <ContentCarousel items={reviewItems} label="Selected work" />
      <VideoPlayer
        caption="A closer look at the work."
        poster={new URL("/examples/signal-cover.svg", document.baseURI).href}
        src={new URL("/walkthrough.mp4", document.baseURI).href}
        title="Studio reel"
        viewport="narrow"
      />
      <ReviewTimeline />
    </div>
  ),
};

export const CompactDarkReview: Story = {
  ...CompactReview,
  globals: { ...CompactReview.globals, mode: "dark" },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "With controls",
          <ContentCarousel items={items} key="with-controls" label="Selected work with controls" />,
        ],
        [
          "Without controls",
          <ContentCarousel
            items={items}
            key="without-controls"
            label="Selected work without controls"
            showControls={false}
          />,
        ],
        [
          "Linked captions",
          <ContentCarousel items={reviewItems} key="linked-captions" label="Linked work samples" />,
        ],
      ]}
      wide
    />
  ),
};
