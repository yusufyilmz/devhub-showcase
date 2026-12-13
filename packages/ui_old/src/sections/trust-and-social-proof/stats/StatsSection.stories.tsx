import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { StatsSection } from "./StatsSection";

const meta = {
  args: sectionStory("stats"),
  component: StatsSection,
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 4.45vw, 64px)" }}>
        <PortfolioStoryFrame fullBleed>
          <Story />
        </PortfolioStoryFrame>
      </div>
    ),
  ],
  id: "ui-old-sections-stats-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Trust And Social Proof/Stats/Stats Section",
} satisfies Meta<typeof StatsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("stats", "compact") };

export const MetricIndex: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "stats-metric-index" },
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Atlas in numbers" });
    await expect(region).toHaveAttribute("data-section-layout", "stats-metric-index");
    const metrics = canvas.getAllByRole("listitem");
    await expect(metrics).toHaveLength(3);
    await expect(metrics[0]).toHaveTextContent("240");
    await expect(metrics[0]).toHaveTextContent("Reports indexed");
    await expect(metrics[0]?.querySelector('[data-slot="separator"]')).toBeVisible();
  },
};

export const SummaryBand: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "stats-summary-band" },
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Atlas in numbers" });
    await expect(region).toHaveAttribute("data-section-layout", "stats-summary-band");
    const metrics = canvas.getAllByRole("listitem");
    await expect(metrics).toHaveLength(3);
    const [first, second] = metrics;
    if (!first || !second) throw new Error("The summary band needs two metrics to check layout.");
    await expect(first).toHaveAttribute("data-slot", "card");
    await expect(canvas.getByText("From education to transport.")).toBeVisible();

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(region).containerType !== "inline-size") return;
    try {
      for (const [width, stacked] of [
        [1312, false],
        [704, false],
        [335, true],
      ] as const) {
        region.style.width = `${width}px`;
        const secondBelowFirst =
          second.getBoundingClientRect().top > first.getBoundingClientRect().top;
        await expect(secondBelowFirst, `Summary band with ${width}px of content`).toBe(stacked);
      }
    } finally {
      region.style.removeProperty("width");
    }
  },
};
