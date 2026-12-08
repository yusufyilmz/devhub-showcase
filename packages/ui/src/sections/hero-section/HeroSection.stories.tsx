import type { Meta, StoryObj } from "@storybook/react-vite";

import type { SectionOptions } from "@shared/types";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { HeroSection } from "./HeroSection";

const meta = {
  args: sectionStory("hero"),
  component: HeroSection,
  decorators: [
    (Story, context) => (
      <PortfolioStoryFrame fullBleed={context.args.section.options?.layout === "hero-cinematic"}>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Hero Section",
} satisfies Meta<typeof HeroSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("hero", "compact") };
export const Empty: Story = { args: sectionStory("hero", "empty") };

const poster = meta.args.section.options?.mediaUrl;

function cinematicStory(background: NonNullable<SectionOptions["background"]>): Story {
  return {
    args: {
      preview: false,
      section: {
        ...meta.args.section,
        options: { ...meta.args.section.options, background, layout: "hero-cinematic" },
      },
    },
    parameters: { layout: "fullscreen", pageCanvas: true },
  };
}

export const CinematicVideo = cinematicStory({
  kind: "video",
  poster,
  url: new URL("./fixtures/background.webm", import.meta.url).href,
});

export const CinematicGif = cinematicStory({
  kind: "gif",
  overlay: "strong",
  position: "top",
  poster,
  url: new URL("./fixtures/background.gif", import.meta.url).href,
});

export const CinematicPoster = cinematicStory({ kind: "video", poster, url: "" });

export const WithAction: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: { ...meta.args.section.options, actionUrl: "https://example.com/projects" },
    },
  },
};

export const CenteredIntroduction: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: {
        ...meta.args.section.options,
        actionUrl: "https://example.com/projects",
        layout: "hero-centered",
      },
    },
  },
};

export const FullWidthImage: Story = {
  args: {
    section: {
      ...meta.args.section,
      options: {
        ...meta.args.section.options,
        actionUrl: "https://example.com/projects",
        layout: "hero-cover",
      },
    },
  },
};
