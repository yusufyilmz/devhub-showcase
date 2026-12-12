import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { EducationsSection } from "./EducationSection";

const meta = {
  args: {
    educations: [
      {
        createdAt: "2025-06-01T12:00:00Z",
        degree: "MA",
        description: "Studied accessible design for public services.",
        fieldOfStudy: "Interaction Design",
        finishedAt: "2022-06-01",
        gpa: null,
        id: "example-education",
        institution: "North Design School",
        institutionLink: "https://example.com/design-school",
        startedAt: "2020-09-01",
        updatedAt: "2025-06-01T12:00:00Z",
      },
    ],
  },
  component: EducationsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-education",
  parameters: { layout: "fullscreen" },
  title: "UI Old/Sections/Portfolio And Resume/Education/Education Section",
} satisfies Meta<typeof EducationsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CredentialCard: Story = {};

export const Phone: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Sep 2020 - Jun 2022")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "North Design School" })).toBeVisible();
    await expect(canvas.getByText("MA in Interaction Design")).toBeVisible();
  },
  render: (args) => (
    <div style={{ maxWidth: 375 }}>
      <EducationsSection {...args} />
    </div>
  ),
};
