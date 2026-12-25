import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { createEmptyProfile } from "@internal/types";

import { getPortfolioResources } from "../../document/portfolio";
import { EngineerPage } from "./EngineerPage";
import { PortfolioLayout } from "./PortfolioLayout";

const sample = {
  ...createEmptyProfile({ email: "alex@example.test" }),
  about: ["I build web interfaces with a focus on accessibility."],
  name: "Alex Morgan",
  portfolioLanguage: "en" as const,
  projects: [
    {
      company: "Example Studio",
      description: "An accessible interface for browsing community events.",
      experienceId: null,
      id: "event-directory",
      name: "Event Directory",
      public: true,
      skills: ["TypeScript"],
      sourceUrl: null,
      url: "https://example.test/events",
    },
  ],
  summary: "Design and engineering for the web.",
  title: "Product engineer",
};
const meta = {
  component: PortfolioLayout,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Portfolio/Layouts",
} satisfies Meta<typeof PortfolioLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Designer: Story = {
  args: { profile: { ...sample, portfolioType: "designer" }, username: "alex-morgan" },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("link", { name: /Download CV/ })).toHaveAttribute(
      "href",
      "/alex-morgan/cv.pdf",
    );
    await expect(canvasElement.querySelector("#main-content")).toHaveAttribute("tabindex", "-1");
  },
};

export const Engineer: Story = {
  args: { profile: { ...sample, portfolioType: "engineer" }, username: "alex-morgan" },
  play: async ({ canvas, userEvent }) => {
    const heading = canvas.getByRole("heading", { level: 1 });
    await expect(heading).toHaveTextContent("Alex Morgan");
    await expect(heading.closest(".hero-frame")).toHaveStyle({
      "background-color": "rgba(0, 0, 0, 0)",
      "border-width": "0px",
    });
    await expect(canvas.getByRole("navigation", { name: "Portfolio sections" })).toBeVisible();
    const reveal = canvas.getByRole("button", { name: /Hover to explore|Tap for details/ });
    await userEvent.click(reveal);
    await expect(reveal).toHaveAttribute("aria-expanded", "true");
    await expect(await canvas.findByRole("link", { name: "Visit project" })).toHaveAttribute(
      "href",
      "https://example.test/events",
    );
  },
  render: ({ profile: example }) => (
    <EngineerPage featured profile={example} resources={getPortfolioResources(example)} />
  ),
};

export const EngineerFramed: Story = {
  args: Engineer.args,
  play: async ({ canvas }) => {
    const frame = canvas.getByRole("heading", { level: 1 }).closest(".hero-frame");
    await expect(frame).toHaveStyle({ "border-width": "1px" });
    await expect(frame).not.toHaveStyle({ "background-color": "rgba(0, 0, 0, 0)" });
  },
  render: ({ profile: example }) => (
    <EngineerPage
      featured
      heroVariant="framed"
      profile={example}
      resources={getPortfolioResources(example)}
    />
  ),
};
