import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { AboutHeroSection } from "./AboutHeroSection";

const meta = {
  args: sectionStory("about-hero"),
  component: AboutHeroSection,
  decorators: [
    (Story, context) => (
      <PortfolioStoryFrame fullBleed={context.parameters.pageCanvas === true}>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-about-hero-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Introduction And Identity/Hero/About Hero Section",
} satisfies Meta<typeof AboutHeroSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("about-hero", "compact") };

function splitAboutHero(width: number): Story {
  return {
    args: {
      section: {
        ...meta.args.section,
        options: { ...meta.args.section.options, layout: "about-hero-split" },
      },
    },
    globals: { brand: "default", mode: "dark", theme: "platform" },
    parameters: { layout: "fullscreen", pageCanvas: true },
    play: async ({ canvas }) => {
      const heading = canvas.getByRole("heading", { name: "Meet Alex Morgan" });
      const region = canvas.getByRole("region", { name: "Meet Alex Morgan" });
      const artwork = region.querySelector("img");
      await expect(region).toHaveAttribute("data-section-layout", "about-hero-split");
      await expect(heading).toBeVisible();
      await expect(
        canvas.getByText("Independent designer and illustrator based in Barcelona."),
      ).toBeVisible();
      await expect(artwork?.getAttribute("src")?.endsWith("/examples/form-study.svg")).toBe(true);
      await expect(artwork && heading.compareDocumentPosition(artwork)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    },
    render: (args) => (
      <div style={{ width }}>
        <AboutHeroSection {...args} />
      </div>
    ),
  };
}

export const SplitDesktop = splitAboutHero(1440);
export const SplitTablet = splitAboutHero(768);
export const SplitPhone = splitAboutHero(375);
