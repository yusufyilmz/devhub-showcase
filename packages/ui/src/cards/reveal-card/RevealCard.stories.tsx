import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { cardStoryImages } from "../story-images";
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
  decorators: [
    (Story, { id }) => (
      <div className={id.endsWith("--all-variants") ? "w-full" : "max-w-sm"}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Reveal Card",
} satisfies Meta<typeof RevealCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};
export const Expanded: Story = { args: { defaultExpanded: true } };
export const Rich: Story = { args: { media, mode: "rich" } };
export const Quiet: Story = { args: { mode: "quiet" } };
export const Feature: Story = {
  args: {
    backdrop: "accent",
    brief: "A portfolio and a downloadable CV from the same details.",
    details:
      "Choose a layout and a CV format. One update keeps both ready, and nothing is public until you publish it.",
    heading: "Your work. Your story.",
  },
};
export const Project: Story = {
  args: {
    brief: "Build pages from sections, with a private draft until you publish.",
    details: "A page builder with themes, reusable sections and live preview.",
    heading: "PageForge",
    // biome-ignore lint/performance/noImgElement: stories use inline artwork.
    media: <img alt="PageForge preview" src={cardStoryImages.noon} />,
    mode: "rich",
    subtitle: "Product design and engineering",
  },
};

export const DisclosureModes: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button", { name: "Show details" })[0];
    if (!trigger) throw new Error("Missing disclosure control");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
  render: (args) => (
    <div className="grid gap-md md:grid-cols-3">
      <RevealCard {...args} mode="standard" />
      <RevealCard {...args} mode="quiet" />
      <RevealCard {...args} media={media} mode="rich" />
    </div>
  ),
};

/** The live copy variant: the toggle says what to do for mouse, touch or keyboard. */
export const WithHints: Story = {
  args: { credit: "Photography: Fictional Studio, 2026", hints: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    const hint = matchMedia("(pointer: coarse)").matches ? "Tap for details" : "Hover to explore";
    await expect(canvas.getByText(hint)).toBeVisible();
    await expect(trigger).toHaveAccessibleName(hint);
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(trigger).toHaveAccessibleName("Hide details");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveAccessibleName("Show details");
    await userEvent.tab();
    await expect(trigger).toHaveAccessibleName(hint);
  },
};

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button", { name: "Show details" })[0];
    if (!trigger) throw new Error("Missing disclosure control");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Standard", <RevealCard key="Standard" {...args} mode="standard" />],
        ["Quiet", <RevealCard key="Quiet" {...args} mode="quiet" />],
        ["Rich", <RevealCard key="Rich" {...args} media={media} mode="rich" />],
        ["Initially expanded", <RevealCard key="Initially expanded" {...args} defaultExpanded />],
        ["Accent backdrop", <RevealCard key="Accent backdrop" {...args} {...Feature.args} />],
        [
          "Interaction hints",
          <RevealCard
            key="Interaction hints"
            {...args}
            {...WithHints.args}
            hints={{
              close: "Hide details",
              hover: "Details",
              keyboard: "Details",
              touch: "Show details",
            }}
          />,
        ],
      ]}
    />
  ),
};
