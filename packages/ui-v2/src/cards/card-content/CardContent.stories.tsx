import type { Meta, StoryObj } from "@storybook/react-vite";

import { cardStoryImages } from "../story-images";
import { CardContent } from "./CardContent";

const media = (
  // biome-ignore lint/performance/noImgElement: stories use inline artwork.
  <img alt="" className="size-full object-cover" src={cardStoryImages.evening} />
);

const meta = {
  args: {
    author: { name: "Mina Chen", subtitle: "Designer" },
    description: "Findings from a week of research.",
    media,
    metadata: "5 min read",
    title: "Field notes",
  },
  component: CardContent,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Card Content",
} satisfies Meta<typeof CardContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stacked: Story = { args: { layout: "stacked", media: undefined } };
export const StackedWithMedia: Story = { args: { layout: "stacked" } };
export const Split: Story = { args: { layout: "split" } };
export const OverlayLightScrim: Story = {
  args: { layout: "overlay", overlay: "light", tone: "media" },
};
export const OverlayHeavyScrim: Story = {
  args: { layout: "overlay", overlay: "heavy", tone: "media" },
};
export const OverlayGradientScrim: Story = {
  args: { layout: "overlay", overlay: "gradient", tone: "media" },
};
export const SolidTreatment: Story = { args: { layout: "stacked", treatment: "solid" } };
export const Minimal: Story = { args: { layout: "stacked", size: "sm", treatment: "minimal" } };
export const ExtraLarge: Story = { args: { size: "xl" } };

export const LayoutsAndSizes: Story = {
  render: (args) => (
    <div className="grid gap-md">
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <div className="grid gap-md" key={size}>
          <CardContent {...args} layout="stacked" media={undefined} size={size} />
          <CardContent {...args} layout="split" size={size} />
          <CardContent {...args} layout="overlay" overlay="gradient" size={size} tone="media" />
        </div>
      ))}
    </div>
  ),
};
