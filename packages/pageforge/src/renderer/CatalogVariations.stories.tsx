import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { catalogVariations } from "../catalog/sections/catalog-variations";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";
import { sectionLandmarks } from "./landmarks";

const artwork = ["art-pf-app", "art-pf-posters", "art-pf-dashboard", "art-pf-identity"];
const assets = ["Wayfinder", "Night programme", "Ledger", "Corner Press"].map((label, index) => ({
  bytes: 190,
  id: `10000000-0000-4000-8000-00000000000${index + 1}`,
  label,
  status: "approved" as const,
}));
const examples = catalogVariations(assets);
function saved(name: string) {
  const section = examples.find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error(`Missing template ${name}`);
  return readSection(serializeSection(section));
}
const meta = {
  args: {
    assetUrl: (key: string) =>
      `/artwork/projects/${artwork[assets.findIndex((asset) => asset.id === key)]}.svg`,
    hrefForPage: () => undefined,
    section: saved("Two-day schedule"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-catalog-variations",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Preview/Catalog Variations",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;
function gallery(...names: string[]): Story {
  const sections = names.map(saved);
  const landmarks = sectionLandmarks(sections);
  return {
    render: (args) => (
      <div className="grid grid-cols-1 gap-xl">
        {sections.map((section) => (
          <ComposedSection {...args} key={section.id} landmarks={landmarks} section={section} />
        ))}
      </div>
    ),
  };
}
export const Curriculum: Story = {
  ...gallery("Course curriculum", "Studio notebook"),
  play: async ({ canvas, userEvent }) => {
    const question = canvas.getByRole("button", { name: /02 · Carve and proof/ });
    await userEvent.click(question);
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(/Cut the light areas/)).toBeVisible();
  },
};
export const Artwork: Story = {
  ...gallery("Artwork mosaic", "Artwork masonry", "Artwork cards", "Artwork carousel"),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByAltText("Wayfinder")[0]).toBeVisible();
    await expect(canvas.getAllByText("Night programme")[0]).toBeVisible();
  },
};
export const Editorial = gallery("Reading layout", "Photo essay");
export const Inquiries: Story = {
  ...gallery("Project inquiry", "Inline inquiry", "Opening hours", "Visit details"),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole("textbox")).toHaveLength(6);
    for (const field of canvas.getAllByRole("textbox")) await expect(field).toBeDisabled();
    await expect(canvasElement.querySelector("form")).toBeNull();
  },
};
export const Reference = gallery("FAQ with introduction", "Reversed FAQ");
export const Commerce = gallery(
  "Featured menu",
  "Menu by course",
  "Editorial collections",
  "Inline basket",
);
export const Productivity = gallery("Task grid", "Focus session", "Compact agenda");
export const Schedule: Story = {
  ...gallery("Two-day schedule", "Availability and booking"),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Day 1" }));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() =>
      expect(canvas.getByRole("tab", { name: "Day 2" })).toHaveAttribute("aria-selected", "true"),
    );
    await expect(canvas.getByText(/Neighbourhood walk/)).toBeVisible();
    await expect(canvas.getByText("No places available")).toBeVisible();
  },
};
export const Trust = gallery("Credentials", "Metric index");
export const Fitness = gallery(
  "Training and meals",
  "Working set",
  "Workout focus",
  "Fitness dashboard",
);
export const Jobs = gallery("Compact job index");
export const Conversation: Story = {
  ...gallery("Visitor welcome", "Visitor conversation"),
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("textbox")).toBeNull();
    await expect(canvas.queryByRole("link")).toBeNull();
  },
};
