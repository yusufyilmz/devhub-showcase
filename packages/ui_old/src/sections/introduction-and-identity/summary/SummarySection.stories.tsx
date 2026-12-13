import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { type PortfolioProfile, profile } from "@shared/types";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { SummarySection } from "./SummarySection";

const approvedProfile: PortfolioProfile = {
  ...profile,
  cvUrl: "/cv.pdf",
  email: "hello@example.com",
  experiences: [],
  location: "Barcelona, Spain",
  name: "Alex Morgan",
  projects: [
    {
      company: "Atlas Studio",
      description: "A searchable archive for a local design studio.",
      experienceId: null,
      id: "example-project",
      name: "The Atlas archive",
      public: true,
      skills: [],
      sourceUrl: null,
      url: "https://example.com/archive",
    },
  ],
  summary: "I design clear, accessible tools for public-interest teams.",
  title: "Independent designer",
};

const meta = {
  component: SummarySection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-summary-section",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Introduction And Identity/Summary/Summary Section",
} satisfies Meta<typeof SummarySection>;

export default meta;
type Story = StoryObj<typeof meta>;

function featuredSummary(width: number): Story {
  return {
    args: { featured: true, profile: approvedProfile },
    globals: { brand: "default", mode: "dark", theme: "platform" },
    play: async ({ canvas }) => {
      const name = canvas.getByRole("heading", { level: 1, name: "Alex Morgan." });
      const role = canvas.getByRole("heading", { name: "Independent designer" });
      const contact = canvas.getByRole("link", { name: "Let’s talk" });
      const projectPanel = canvas.getByRole("complementary", { name: "Selected work" });
      const projectLink = canvas.getByRole("link", { name: /The Atlas archive/ });

      await expect(name).toBeVisible();
      await expect(role).toBeVisible();
      await expect(canvas.getByRole("link", { name: /Explore my work/ })).toHaveAttribute(
        "href",
        "#projects",
      );
      await expect(canvas.getByRole("link", { name: "Download CV" })).toHaveAttribute(
        "href",
        "/cv.pdf",
      );
      await expect(contact).toHaveAttribute("href", "mailto:hello@example.com");
      await expect(projectLink).toHaveAttribute("href", "https://example.com/archive");
      await expect(contact.compareDocumentPosition(projectPanel)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    },
    render: (args) => (
      <div style={{ width }}>
        <SummarySection {...args} />
      </div>
    ),
  };
}

export const Default: Story = {};
export const FeaturedDesktop = featuredSummary(1440);
export const FeaturedTablet = featuredSummary(768);
export const FeaturedPhone = featuredSummary(375);
