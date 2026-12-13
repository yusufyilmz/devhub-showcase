import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ProgramsSection } from "./ProgramsSection";

const meta = {
  args: {
    programs: [
      {
        description: "Native seed, hand tools, one morning.",
        id: "verge",
        illustration: "grove-vase",
        title: "Verge planting",
      },
      {
        description: "A window box and a season of notes.",
        id: "kits",
        illustration: "field-window",
        title: "School kits",
      },
      {
        description: "Neighbours look after one strip each.",
        id: "adoption",
        illustration: "home-house",
        title: "Street adoption",
      },
    ],
    title: "What we do",
  },
  component: ProgramsSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-programs",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Education And Learning/Programs/Programs Section",
} satisfies Meta<typeof ProgramsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IllustratedGrid: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};

export const FeaturedProgram: Story = { args: { layout: "featured-program" } };

export const SuppliedArtwork: Story = {
  args: {
    layout: "featured-program",
    programs: [
      {
        id: "atlas",
        image: { alt: "Atlas interface", src: "/examples/atlas-interface.svg" },
        title: "Designing maps",
      },
      {
        id: "orbit",
        image: { alt: "Orbit brand sample", src: "/examples/orbit-brand.svg" },
        title: "Visual identity",
      },
      {
        id: "signal",
        image: { alt: "Signal report cover", src: "/examples/signal-cover.svg" },
        title: "Editorial systems",
      },
    ],
    title: "Studio workshops",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Atlas interface" })).toBeVisible();
    await expect(canvas.getAllByRole("img")).toHaveLength(3);
  },
};
