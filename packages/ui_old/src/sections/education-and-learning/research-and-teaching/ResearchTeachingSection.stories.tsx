import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ResearchTeachingSection } from "./ResearchTeachingSection";

const meta = {
  args: {
    courses: [
      { details: "MSc", id: "hydrology", term: "Autumn", title: "Hydrology for planners" },
      { details: "BSc", id: "field-methods", term: "Spring", title: "Field methods" },
    ],
    projects: [
      {
        details: "A shared sensor network with two municipalities.",
        id: "gauges",
        title: "Street Gauges",
      },
      { details: "Oral histories of past floods.", id: "memory", title: "Water Memory" },
    ],
  },
  component: ResearchTeachingSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-research-and-teaching",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Education And Learning/Research And Teaching/Research Teaching Section",
} satisfies Meta<typeof ResearchTeachingSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectsAndTeaching: Story = {
  args: {
    courses: [
      { details: "Autumn · MSc", id: "hydrology", title: "Hydrology for planners" },
      { details: "Spring · BSc", id: "field-methods", title: "Field methods" },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Current projects" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
  },
};

export const CoursesByTerm: Story = {
  args: { layout: "courses-by-term", office: "Office · Room 4.12 · Thursdays" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Autumn")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Hydrology for planners" })).toBeVisible();
  },
};
