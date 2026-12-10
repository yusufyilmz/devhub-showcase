import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardContent } from "./CardContent";

// A token-coloured placeholder stands in for photography, so the scrim and copy can be checked.
const media = <div className="size-full bg-gradient-to-br from-primary/40 to-accent" />;

const meta = {
  args: {
    author: { name: "Mina Chen", subtitle: "Designer" },
    description: "Findings from a week of research.",
    media,
    metadata: "5 min read",
    title: "Field notes",
  },
  component: CardContent,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/CardContent",
} satisfies Meta<typeof CardContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stacked: Story = { args: { layout: "stacked" } };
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
