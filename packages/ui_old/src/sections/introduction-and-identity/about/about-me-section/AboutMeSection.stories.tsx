import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { AboutMeSection } from "./AboutMeSection";

const meta = {
  args: {
    profile: {
      about: ["I work with cultural organizations and research teams."],
      cvUrl: "/cv.pdf",
      education: [],
      email: "hello@example.com",
      experiences: [],
      github: "",
      languages: [],
      linkedin: "",
      location: "Barcelona, Spain",
      name: "Alex Morgan",
      phone: "",
      projects: [],
      skills: {},
      summary: "I design clear, accessible tools for public-interest teams.",
      title: "Independent designer",
      website: "",
    },
  },
  component: AboutMeSection,
  decorators: [
    (Story, context) => (
      <PortfolioStoryFrame fullBleed={context.parameters.pageCanvas === true}>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-about-me-section",
  title: "UI Old/Sections/Introduction And Identity/About/About Me Section",
} satisfies Meta<typeof AboutMeSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BiographyAndResume: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("I work with cultural organizations and research teams."),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "View my Resume" })).toHaveAttribute(
      "href",
      "/cv.pdf?view=1",
    );
    await expect(canvas.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:hello@example.com",
    );
  },
};

export const TabletIdentity: Story = {
  parameters: { layout: "fullscreen", pageCanvas: true },
  play: async ({ canvas, canvasElement }) => {
    const monogram = canvas.getByText("AM");
    const name = canvas.getByRole("heading", { name: "Alex Morgan" });
    const role = canvas.getByText("Independent designer");
    const paragraph = canvas.getByText("I work with cultural organizations and research teams.");
    const resume = canvas.getByRole("link", { name: "View my Resume" });
    await expect(monogram).toBeVisible();
    await expect(name).toBeVisible();
    await expect(role).toBeVisible();
    await expect(paragraph).toBeVisible();
    await expect(resume).toBeVisible();

    const layout = canvasElement.querySelector(".about-me-layout");
    const identity = name.closest(".about-me-identity");
    const avatar = monogram.closest('[data-slot="avatar"]');
    const biography = paragraph.closest(".about-me-biography");
    if (!layout || !identity || !avatar || !biography) {
      throw new Error("The identity and biography must have separate layout regions.");
    }

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(layout).containerType !== "inline-size") return;
    const identityBox = identity.getBoundingClientRect();
    const avatarBox = avatar.getBoundingClientRect();
    const biographyBox = biography.getBoundingClientRect();
    await expect(identityBox.left).toBeGreaterThan(avatarBox.right);
    await expect(identityBox.top).toBeLessThan(avatarBox.bottom);
    await expect(biographyBox.top).toBeGreaterThan(Math.max(identityBox.bottom, avatarBox.bottom));
    await expect(biographyBox.width).toBe(layout.getBoundingClientRect().width);
  },
  render: (args) => (
    <div className="p-lg" style={{ width: 768 }}>
      <AboutMeSection {...args} />
    </div>
  ),
};
