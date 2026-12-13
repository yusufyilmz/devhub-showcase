import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { CaseStudySection } from "./CaseStudySection";

const meta = {
  args: {
    chapters: [
      {
        body: "People asked for a nicer walk, but every map treated a walk as a delay to shorten.",
        id: "challenge",
        title: "The challenge",
      },
      {
        body: "We walked the routes ourselves, noted shade, noise and benches, then tested three ways of showing them.",
        id: "process",
        title: "The process",
      },
      {
        body: "A calm single map, one suggestion at a time, with the reason written underneath.",
        id: "outcome",
        title: "What came out",
      },
    ],
    description: "A map that suggests the pleasant way, not only the fast one.",
    eyebrow: "App · 2026",
    facts: [
      { id: "role", label: "Role", value: "Design and front end" },
      { id: "team", label: "Team", value: "Two people" },
      { id: "length", label: "Length", value: "Fourteen weeks" },
      { id: "status", label: "Status", value: "Concept study" },
    ],
    title: "Wayfinder, a walking companion",
  },
  component: CaseStudySection,
  id: "ui-old-sections-case-study",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Portfolio And Resume/Case Study/Case Study Section",
} satisfies Meta<typeof CaseStudySection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectFactsAndChapters: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("region", { name: "Wayfinder, a walking companion" }),
    ).toBeVisible();
    await expect(canvas.getByText("Fourteen weeks")).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  },
};

export const OverviewOnly: Story = {
  args: { chapters: [], facts: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
    await expect(canvas.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  },
};
