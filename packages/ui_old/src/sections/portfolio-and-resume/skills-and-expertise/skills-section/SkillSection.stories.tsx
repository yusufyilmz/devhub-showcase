import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { SkillSection } from "./SkillSection";

const groups = {
  "AI & integrations": [
    "Dify",
    "AI-assisted workflows",
    "Slack APIs",
    "Google Ads APIs",
    "Automated notifications",
  ],
  "Backend & data": [
    "Node.js",
    "REST APIs",
    ".NET/C#",
    "Prisma",
    "PostgreSQL",
    "MSSQL",
    "MongoDB",
    "Redis",
    "Kafka.js",
    "BigQuery",
    "ETL",
  ],
  Frontend: [
    "React",
    "Next.js (App Router)",
    "TypeScript",
    "JavaScript",
    "Redux",
    "Zustand",
    "MUI",
    "Tailwind CSS",
    "SSR",
    "Micro-frontends",
    "Design systems",
  ],
  "Platform & quality": [
    "Monorepos",
    "Turborepo",
    "Docker",
    "Kubernetes",
    "AWS",
    "Google Cloud",
    "GitHub Actions",
    "CI/CD",
    "Storybook",
    "Chromatic",
    "Jest",
    "React Testing Library",
    "Playwright",
    "Cypress",
  ],
};

const skills = Object.fromEntries(
  (["Frontend", "Backend & data", "AI & integrations", "Platform & quality"] as const).map(
    (type) => [
      type,
      groups[type].map((name) => ({
        createdAt: "2025-06-01T12:00:00Z",
        experienceYear: null,
        id: name,
        name,
        projects: [],
        type,
        updatedAt: "2025-06-01T12:00:00Z",
      })),
    ],
  ),
);

const meta = {
  args: { skills },
  component: SkillSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[74rem] min-[48rem]:w-[calc(100%-6rem)]">
          <Story />
        </div>
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-portfolio-skills",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Portfolio And Resume/Skills And Expertise/Skills Section/Skill Section",
} satisfies Meta<typeof SkillSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CategoryCards: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Skills" })).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    await expect(canvas.getByText("React Testing Library")).toBeVisible();
  },
};
