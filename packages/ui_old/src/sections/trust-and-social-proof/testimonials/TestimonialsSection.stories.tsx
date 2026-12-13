import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TestimonialsSection } from "./TestimonialsSection";

const meta = {
  args: sectionStory("testimonials"),
  component: TestimonialsSection,
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 4.45vw, 64px)" }}>
        <PortfolioStoryFrame fullBleed>
          <Story />
        </PortfolioStoryFrame>
      </div>
    ),
  ],
  id: "ui-old-sections-testimonials-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Trust And Social Proof/Testimonials/Testimonials Section",
} satisfies Meta<typeof TestimonialsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("testimonials", "compact") };

export const QuotePair: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, layout: "testimonials-quote-pair" },
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "What collaborators say" });
    const [first, second] = canvas.getAllByRole("figure");
    if (!first || !second) throw new Error("The quote pair needs two quotes to check layout.");
    await expect(first).toHaveTextContent("Sam Rivera");
    await expect(second).toHaveTextContent("Festival director");
    await expect(region.querySelectorAll("blockquote")).toHaveLength(2);

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(region).containerType !== "inline-size") return;
    try {
      for (const [width, stacked] of [
        [1312, false],
        [704, true],
        [335, true],
      ] as const) {
        region.style.width = `${width}px`;
        const secondBelowFirst =
          second.getBoundingClientRect().top > first.getBoundingClientRect().top;
        await expect(secondBelowFirst, `Quote pair with ${width}px of content`).toBe(stacked);
      }
    } finally {
      region.style.removeProperty("width");
    }
  },
};

export const ProjectSpotlight: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: meta.args.section.items.slice(0, 1).map((item) => ({
        ...item,
        imageUrl: "/examples/atlas-interface.svg",
      })),
      options: { layout: "testimonials-project-spotlight" },
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "What collaborators say" });
    const artwork = region.querySelector("img");
    const quote = canvas.getByRole("figure");
    if (!artwork) throw new Error("The project artwork is missing.");
    await expect(artwork).toHaveAttribute("src", "/examples/atlas-interface.svg");
    await waitFor(() => expect(artwork.naturalWidth).toBeGreaterThan(0));
    await expect(quote).toHaveTextContent("Research lead");

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(region).containerType !== "inline-size") return;
    try {
      for (const [width, stacked] of [
        [1312, false],
        [704, true],
        [335, true],
      ] as const) {
        region.style.width = `${width}px`;
        const quoteLeftOfArtwork =
          quote.getBoundingClientRect().left < artwork.getBoundingClientRect().left;
        await expect(quoteLeftOfArtwork, `Project spotlight with ${width}px of content`).toBe(
          stacked,
        );
      }
    } finally {
      region.style.removeProperty("width");
    }
  },
};
