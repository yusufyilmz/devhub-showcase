import type { Meta, StoryObj } from "@storybook/react-vite";

import { RevealCard } from "./RevealCard";

const media = (
  <svg
    aria-hidden="true"
    className="block h-40 w-full"
    preserveAspectRatio="none"
    viewBox="0 0 100 40"
  >
    <rect className="fill-muted" height="40" width="100" />
    <path className="fill-primary/60" d="M0 40 L30 8 L50 26 L70 14 L100 32 L100 40 Z" />
  </svg>
);

const meta = {
  args: {
    brief: "A short introduction",
    defaultExpanded: false,
    details: "The full story, revealed on focus, hover, or activation.",
    heading: "Case study",
  },
  component: RevealCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/RevealCard",
} satisfies Meta<typeof RevealCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};
export const Expanded: Story = { args: { defaultExpanded: true } };
export const Rich: Story = { args: { media, mode: "rich" } };
export const Quiet: Story = { args: { mode: "quiet" } };
