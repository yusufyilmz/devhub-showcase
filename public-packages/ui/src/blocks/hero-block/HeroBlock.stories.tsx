import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { Media } from "../../displays/media";
import { HeroBlock } from "./HeroBlock";

const visual = <Media imageUrl="/examples/atlas-interface.svg" title="Atlas interface" />;

const meta = {
  args: {
    actions: <Button href="#work">Explore work</Button>,
    description: "Mira Vale designs calm, useful tools for teams that look after public places.",
    eyebrow: "Product designer",
    headingId: "hero-title",
    notes: "Available from March",
    title: "Design for public life",
  },
  component: HeroBlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Blocks/Hero Block",
} satisfies Meta<typeof HeroBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { visual } };

export const CopyOnly: Story = {};

export const AlignedRight: Story = { args: { alignment: "right" } };

export const Centered: Story = { args: { layout: "hero-centered", visual } };

export const Cover: Story = { args: { layout: "hero-cover", visual } };

export const CoverWithoutImage: Story = { args: { layout: "hero-cover" } };

export const Cinematic: Story = {
  args: {
    background: {
      autoPlay: false,
      media: {
        kind: "video",
        overlay: "soft",
        position: "center",
        poster: "/artwork/motion/tides.png",
        url: "/artwork/motion/tides.webm",
      },
    },
    layout: "hero-cinematic",
  },
  parameters: { layout: "fullscreen" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Design for public life" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Play background video" })).toBeVisible();
  },
};

const phrases = ["Portfolios", "Product pages", "Design systems"];

/** The second line types itself. The control beside the actions stops it. */
export const TypedHeadline: Story = {
  args: { phrases, title: "Design for", visual },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause headline" }));
    await expect(canvas.getByRole("button", { name: "Play headline" })).toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        AlignedRight,
        Centered,
        Cinematic,
        CopyOnly,
        Cover,
        CoverWithoutImage,
        Default,
        default: meta,
        TypedHeadline,
      }}
      wide
    />
  ),
};

export const OrbitFoldedLight: Story = { args: { layout: "hero-orbit", light: "fold" } };

export const Orbit: Story = {
  args: {
    actions: (
      <>
        <Button href="#work" size="landing">
          Start a project
        </Button>
        <Button href="#examples" size="landing" variant="link">
          See examples
        </Button>
      </>
    ),
    headingLevel: "h1",
    layout: "hero-orbit",
  },
  parameters: { layout: "fullscreen" },
};

export const OrbitTypedHeadline: Story = {
  args: { ...Orbit.args, phrases, title: "Design for" },
  parameters: { layout: "fullscreen" },
};
