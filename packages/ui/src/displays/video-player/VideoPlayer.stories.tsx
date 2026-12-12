import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Media } from "../media/Media";
import { VideoPlayer } from "./VideoPlayer";

const meta = {
  args: {
    caption: "A closer look at the work.",
    poster: "/examples/signal-cover.svg",
    source: "native",
    src: "/walkthrough.mp4",
    title: "Walkthrough",
    viewport: "wide",
  },
  component: VideoPlayer,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-4xl">
      <VideoPlayer
        {...args}
        poster={args.poster && new URL(args.poster, document.baseURI).href}
        src={args.src && new URL(args.src, document.baseURI).href}
      />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Displays/Video Player",
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Narrow: Story = { args: { viewport: "narrow" } };

export const Embed: Story = {
  args: {
    caption: "A closer look at the work.",
    source: "embed",
    src: undefined,
    title: "Example project video",
    youtubeId: "dQw4w9WgXcQ",
  },
};

export const EmbedInteraction: Story = {
  args: { ...Embed.args },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Load YouTube video/ }));
    await expect(canvasElement.querySelector("iframe")).not.toBeNull();
  },
};

export const InsideMedia: Story = {
  play: async ({ canvasElement }) => {
    const frames = canvasElement.querySelectorAll('[data-slot="media"]');
    await expect(frames).toHaveLength(2);
    const [outer, inner] = Array.from(frames);
    if (!outer || !inner) throw new Error("Missing Media frame");
    await expect(getComputedStyle(outer).boxShadow).toContain("5px 10px");
    await expect(getComputedStyle(inner).boxShadow).not.toContain("5px 10px");
    await expect(getComputedStyle(inner).padding).toBe("0px");
    await expect(getComputedStyle(inner).borderWidth).toBe("0px");
  },
  render: () => (
    <Media caption="Studio walkthrough">
      <VideoPlayer source="embed" title="Studio tour" youtubeId="dQw4w9WgXcQ" />
    </Media>
  ),
};

export const AllVariants: Story = {
  play: async ({ canvasElement }) => {
    const frames = canvasElement.querySelectorAll('[data-slot="video-player"] > :first-child');
    await expect(frames).toHaveLength(4);
    for (const frame of frames) {
      await expect(getComputedStyle(frame).boxShadow).toContain("5px 10px");
    }
  },
  render: (args) => {
    const localVideo = {
      ...args,
      poster: new URL(meta.args.poster, document.baseURI).href,
      src: new URL(meta.args.src, document.baseURI).href,
    };
    return (
      <VariantGallery
        variants={[
          [
            "Native · wide",
            <VideoPlayer
              key="native-wide"
              {...localVideo}
              title="Wide walkthrough"
              viewport="wide"
            />,
          ],
          [
            "Native · narrow",
            <VideoPlayer
              key="native-narrow"
              {...localVideo}
              title="Narrow walkthrough"
              viewport="narrow"
            />,
          ],
          [
            "Native · without caption",
            <VideoPlayer
              key="native-without-caption"
              {...localVideo}
              caption={undefined}
              title="Walkthrough without caption"
            />,
          ],
          [
            "YouTube · before consent",
            <VideoPlayer key="youtube-before-consent" {...args} {...Embed.args} />,
          ],
        ]}
      />
    );
  },
};
