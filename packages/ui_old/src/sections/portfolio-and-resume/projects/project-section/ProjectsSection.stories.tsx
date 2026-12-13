import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { ProjectWithCompanyAndSkills } from "@shared/types/db";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { ProjectsSection } from "./ProjectsSection";

const company = {
  created_at: "2025-06-01T12:00:00Z",
  id: "example-studio",
  link: "https://example.com",
  name: "Atlas Studio",
  updated_at: "2025-06-01T12:00:00Z",
};

const atlas = {
  company,
  description: "A searchable archive for a local design studio.",
  id: "example-project",
  imageUrl: "/examples/atlas-interface.svg",
  link: "https://example.com/archive",
  public: true,
  role: "Product designer",
  skills: [],
  title: "The Atlas archive",
} satisfies ProjectWithCompanyAndSkills;

const meta = {
  args: { projects: [atlas] },
  component: ProjectsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <div className="mx-auto max-w-[80rem] px-4">
          <Story />
        </div>
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-portfolio-projects",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Portfolio And Resume/Projects/Project Section/Projects Section",
} satisfies Meta<typeof ProjectsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FeaturedProject: Story = {
  args: { layout: "featured" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "The Atlas archive" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "View project" })).toHaveAttribute(
      "href",
      "https://example.com/archive",
    );
  },
};

export const ProjectIndex: Story = {
  args: {
    description: "Tools and projects I’ve helped build.",
    layout: "index",
    projects: [
      {
        ...atlas,
        description: "Design system, page creation and an evolving product workspace.",
        id: "mydevstudio",
        imageUrl: null,
        link: null,
        role: "",
        title: "MyDevStudio",
      },
      {
        ...atlas,
        description: "Reusable website sections, editor workflows and publishing.",
        id: "pageforge",
        imageUrl: null,
        link: null,
        role: "Independent",
        title: "PageForge",
      },
      {
        ...atlas,
        description: "Fitness and nutrition workspace.",
        id: "myfitness",
        imageUrl: null,
        link: null,
        role: "",
        title: "MyFitness",
      },
    ],
    title: "Selected work",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Selected work" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByRole("heading", { name: "PageForge" })).toBeVisible();
  },
};
