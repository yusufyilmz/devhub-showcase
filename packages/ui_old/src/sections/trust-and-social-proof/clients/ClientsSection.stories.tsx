import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ClientsSection } from "./ClientsSection";

const meta = {
  args: sectionStory("clients"),
  component: ClientsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-clients-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Trust And Social Proof/Clients/Clients Section",
} satisfies Meta<typeof ClientsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Selected clients" });
    const [first, second] = canvas.getAllByRole("listitem");
    const mark = canvas.getByRole("img", { name: "Atlas interface" });
    const name = canvas.getByRole("heading", { name: "Atlas interface" });
    await expect(first).toHaveTextContent("A dashboard that makes research easier to navigate.");
    await expect(second).toHaveTextContent("Orbit identity");
    if (!(mark instanceof HTMLImageElement))
      throw new Error("The client mark is missing its image.");
    await waitFor(() => expect(mark.naturalWidth).toBeGreaterThan(0));
    const grid = region.querySelector<HTMLElement>(".client-marks");
    if (!first || !second || !grid) throw new Error("The client marks layout needs two entries.");

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(grid).containerType !== "inline-size") return;
    try {
      for (const [width, stack] of [
        [1312, false],
        [704, false],
        [335, true],
      ] as const) {
        grid.style.width = `${width}px`;
        const secondBelowFirst =
          second.getBoundingClientRect().top > first.getBoundingClientRect().top;
        const logoBesideName =
          mark.getBoundingClientRect().left < name.getBoundingClientRect().left;
        await expect(secondBelowFirst, `Client marks with ${width}px of content`).toBe(stack);
        await expect(logoBesideName, `Client mark and its name with ${width}px of content`).toBe(
          stack,
        );
      }
    } finally {
      grid.style.removeProperty("width");
    }
  },
};
export const Compact: Story = { args: sectionStory("clients", "compact") };

export const CardsRenderer: Story = {
  args: { section: { ...meta.args.section, renderer: "cards" } },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("heading", { name: "Atlas interface" });
    await expect(title.closest(".section-item-card")).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Atlas interface" })).toBeVisible();
  },
};
