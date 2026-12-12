import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { LegalTextSection } from "./LegalTextSection";

const meta = {
  args: {
    section: {
      ...sectionStory("legal-text").section,
      options: { description: "Permissions for reproducing and sharing studio artwork." },
    },
  },
  component: LegalTextSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-legal-text-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Help And Reference/Legal Text/Legal Text Section",
} satisfies Meta<typeof LegalTextSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("legal-text", "compact") };

export const Phone: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation", { hidden: true })).toHaveAttribute(
      "data-single-clause",
      "true",
    );
    await expect(canvas.getByRole("article", { name: "Permission" })).toBeVisible();
  },
  render: (args) => (
    <div style={{ maxWidth: 375 }}>
      <LegalTextSection {...args} />
    </div>
  ),
};

export const MultipleClauses: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [
        ...meta.args.section.items,
        {
          body: "Credit the studio when sharing approved illustrations.",
          id: "credit",
          title: "Credit",
          url: "",
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Credit" });
    const clause = canvas.getByRole("article", { name: "Credit" });
    await expect(link).toHaveAttribute("href", `#${clause.id}`);
  },
  render: (args) => (
    <div style={{ maxWidth: 375 }}>
      <LegalTextSection {...args} />
    </div>
  ),
};
