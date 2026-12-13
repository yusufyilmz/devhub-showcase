import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { ExperienceWithCompanyProjectAndSkills } from "@shared/types";

import { ExperienceSection } from "./ExperienceSection";

const timestamp = "2026-06-01T12:00:00Z";

const experiences = [
  {
    achievements: ["Product engineering, content tooling and publishing workflows."],
    company: {
      created_at: timestamp,
      id: "north-press",
      link: "",
      name: "North Press",
      updated_at: timestamp,
    },
    companyId: "north-press",
    createdAt: timestamp,
    finishedAt: "2023-05-01",
    id: "north-role",
    projects: [],
    role: "Senior Software Engineer",
    startedAt: "2020-04-01",
    updatedAt: timestamp,
  },
  {
    achievements: ["Research tools, shared frontend systems and library integrations."],
    company: {
      created_at: timestamp,
      id: "atlas-studio",
      link: "",
      name: "Atlas Studio",
      updated_at: timestamp,
    },
    companyId: "atlas-studio",
    createdAt: timestamp,
    finishedAt: null,
    id: "atlas-role",
    projects: [
      {
        description: "A searchable archive for a local design studio.",
        id: "atlas-archive",
        skills: [],
        title: "The Atlas archive",
      },
    ],
    role: "Software Engineer III",
    startedAt: "2023-06-01",
    updatedAt: timestamp,
  },
] satisfies ExperienceWithCompanyProjectAndSkills[];

const meta = {
  args: { experiences },
  component: ExperienceSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-experience",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
} satisfies Meta<typeof ExperienceSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RoleDossier: Story = {
  play: async ({ canvas, userEvent }) => {
    const currentRole = canvas.getByRole("button", { name: /Atlas Studio/ });
    await expect(currentRole).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("heading", { name: "The Atlas archive" })).toBeVisible();
    const previousRole = canvas.getByRole("button", { name: /North Press/ });
    previousRole.focus();
    await userEvent.keyboard("{Enter}");
    await expect(previousRole).toHaveAttribute("aria-expanded", "true");
    await expect(currentRole).toHaveAttribute("aria-expanded", "false");
    await expect(
      canvas.getByText("Product engineering, content tooling and publishing workflows."),
    ).toBeVisible();
  },
};

export const HorizontalDossier: Story = {
  args: { direction: "horizontal", layout: "role-dossier" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("list", { name: "Experience folders" })).toHaveAttribute(
      "data-direction",
      "horizontal",
    );
    await expect(canvas.getByRole("heading", { name: "The Atlas archive" })).toBeVisible();
  },
};

export const CareerHistory: Story = {
  args: { layout: "career-history" },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2088-1396",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();
    const entries = canvas.getAllByRole("listitem");
    await expect(entries).toHaveLength(2);
    await expect(entries[0]).toHaveTextContent("Atlas Studio · Software Engineer III");
    await expect(entries[1]).toHaveTextContent("North Press · Senior Software Engineer");
    await expect(
      canvas.getByText("Research tools, shared frontend systems and library integrations."),
    ).toBeVisible();
  },
};
