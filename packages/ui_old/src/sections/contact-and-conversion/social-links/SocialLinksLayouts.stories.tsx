import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SocialLinksLayouts, type SocialLinksLayoutsProps } from "./SocialLinksLayouts";

const artwork = {
  business: {
    feature: new URL("./artwork/business-feature.svg", import.meta.url).href,
    narrow: new URL("./artwork/business-feature-narrow.svg", import.meta.url).href,
    portrait: new URL("./artwork/business-portrait.svg", import.meta.url).href,
  },
  creator: {
    feature: new URL("./artwork/creator-feature.svg", import.meta.url).href,
    narrow: new URL("./artwork/creator-feature-narrow.svg", import.meta.url).href,
    portrait: new URL("./artwork/creator-portrait.svg", import.meta.url).href,
  },
  musician: {
    feature: new URL("./artwork/musician-feature.svg", import.meta.url).href,
    narrow: new URL("./artwork/musician-feature-narrow.svg", import.meta.url).href,
    portrait: new URL("./artwork/musician-portrait.svg", import.meta.url).href,
  },
};

function example(
  layout: SocialLinksLayoutsProps["layout"],
  title: string,
  description: string,
  feature: [title: string, description: string],
  labels: string[],
): SocialLinksLayoutsProps {
  return {
    caption: "Sample content",
    description,
    feature: {
      description: feature[1],
      href: "https://example.com/feature",
      imageSrc: artwork[layout].feature,
      narrowImageSrc: artwork[layout].narrow,
      title: feature[0],
    },
    id: layout,
    layout,
    links: labels.map((label, index) => ({
      emphasis: index === 0,
      href: `https://example.com/links/${index + 1}`,
      label,
    })),
    portraitSrc: artwork[layout].portrait,
    title,
  };
}

const creator = example(
  "creator",
  "Noa Peretz",
  "Illustrator. New zine every second month.",
  ["Issue 4 is out", "Read the preview"],
  ["Shop the zines", "Commission notes", "Newsletter", "Instagram"],
);

const business = example(
  "business",
  "Fern & Flour",
  "Neighbourhood bakery · open from 07:00.",
  ["This week’s bake", "Cardamom knots, rye with seeds"],
  ["Order for Saturday", "Find the shop", "Opening hours", "Say hello"],
);

const musician = example(
  "musician",
  "Low Tide Club",
  "Four friends, one rehearsal room.",
  ["“Late Ferry” single", "Listen on your service"],
  ["Listen now", "Tour dates", "Merch table", "Mailing list"],
);

const narrow = { layout: "fullscreen", pageCanvas: true, stageWidth: 375 };

const meta = {
  args: creator,
  component: SocialLinksLayouts,
  decorators: [
    (Story, context) => (
      <div style={{ maxWidth: context.parameters.stageWidth }}>
        <Story />
      </div>
    ),
  ],
  id: "ui-old-sections-social-links-layouts",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Social Links/Social Links Layouts",
} satisfies Meta<typeof SocialLinksLayouts>;

export default meta;
type Story = StoryObj<typeof meta>;

const play: Story["play"] = async ({ args, canvas, userEvent }) => {
  await expect(canvas.getByRole("region", { name: args.title })).toBeVisible();
  for (const { href, label } of args.links) {
    await expect(canvas.getByRole("link", { name: label })).toHaveAttribute("href", href);
  }
  await userEvent.tab();
  await expect(canvas.getByRole("link", { name: args.feature?.description })).toHaveFocus();
};

export const Creator: Story = { globals: { brand: "violet", mode: "light" }, play };
export const CreatorMobile: Story = { ...Creator, parameters: narrow };
export const Business: Story = {
  args: business,
  globals: { brand: "copper", mode: "light" },
  play,
};
export const BusinessMobile: Story = { ...Business, parameters: narrow };
export const Musician: Story = {
  args: musician,
  globals: { brand: "graphite", mode: "dark" },
  play,
};
export const MusicianMobile: Story = { ...Musician, parameters: narrow };
