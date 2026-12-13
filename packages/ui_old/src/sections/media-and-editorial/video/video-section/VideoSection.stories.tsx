import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { VideoSection } from "./VideoSection";

const meta = {
  args: sectionStory("video"),
  component: VideoSection,
  decorators: [
    (Story, { args }) => (
      <PortfolioStoryFrame fullBleed={Boolean(args.layout)}>
        {args.layout ? (
          <div className="mx-auto w-[calc(100%-2.5rem)] max-w-[70rem] py-[clamp(2rem,4.6vw,4rem)] min-[48rem]:w-[calc(100%-6rem)]">
            <Story />
          </div>
        ) : (
          <Story />
        )}
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-video-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Media And Editorial/Video/Video Section",
} satisfies Meta<typeof VideoSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const player = canvasElement.querySelector("video");
    await expect(player).toBeVisible();
    await expect(player).toHaveAttribute("controls");
    await expect(player).toHaveAttribute(
      "poster",
      expect.stringMatching(/\/examples\/signal-cover\.svg$/),
    );
    await expect(player).toHaveAttribute("preload", "none");
    await expect(player).not.toHaveAttribute("autoplay");
  },
};
export const Compact: Story = { args: sectionStory("video", "compact") };

export const FeaturedReel: Story = {
  args: {
    layout: "featured-reel",
    section: {
      ...meta.args.section,
      items: meta.args.section.items.map((item) => ({ ...item, title: "Studio reel" })),
      options: {
        columns: 1,
        description: "A study in rhythm, drawn from the Signal poster series.",
      },
      title: "Signal in motion",
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: { layout: "fullscreen", pageCanvas: true },
  play: async ({ canvas, canvasElement }) => {
    const player = canvasElement.querySelector("video");
    await expect(canvas.getByRole("heading", { name: "Signal in motion" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Play video" })).toBeVisible();
    await expect(player).toHaveAttribute(
      "poster",
      expect.stringMatching(/\/examples\/signal-cover\.svg$/),
    );
    await expect(player).toHaveAttribute("preload", "none");
    await expect(player).not.toHaveAttribute("autoplay");
  },
};
