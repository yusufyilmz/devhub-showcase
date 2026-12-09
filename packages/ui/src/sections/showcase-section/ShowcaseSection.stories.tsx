import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ShowcaseSection } from "./ShowcaseSection";

const showcaseArgs = sectionStory("showcase");

const templates = [
  {
    art: "restaurant-dish",
    body: "Seasonal dishes and the people behind the menu.",
    id: "olive-and-ember",
    title: "Olive & Ember",
    url: "https://example.com/olive-and-ember",
    value: "Restaurant",
  },
  {
    art: "orbit-brand",
    body: "An independent designer’s identities and selected projects.",
    id: "orbit-studio",
    title: "Orbit Studio",
    url: "https://example.com/orbit-studio",
    value: "Portfolio",
  },
  {
    art: "signal-cover",
    body: "Long reads on design, culture and everyday life.",
    id: "signal-journal",
    title: "Signal Journal",
    url: "https://example.com/signal-journal",
    value: "Blog",
  },
];

const meta = {
  args: showcaseArgs,
  component: ShowcaseSection,
  decorators: [
    (Story, { args }) => (
      <PortfolioStoryFrame fullBleed={Boolean(args.layout)}>
        {args.layout ? (
          <div className="mx-auto w-[calc(100%-2rem)] max-w-[75rem] py-[clamp(2rem,4.45vw,4rem)] min-[48rem]:w-[calc(100%-6rem)]">
            <Story />
          </div>
        ) : (
          <Story />
        )}
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Showcase Section",
} satisfies Meta<typeof ShowcaseSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("showcase", "compact") };
export const Empty: Story = { args: sectionStory("showcase", "empty") };

export const TemplateGallery: Story = {
  args: {
    eyebrow: "Template showcase",
    layout: "template-gallery",
    section: {
      ...showcaseArgs.section,
      items: templates.map(({ art, ...item }) => ({
        ...item,
        imageUrl: new URL(
          `./examples/${art}.svg`,
          globalThis.location?.href ?? "http://localhost:6006/",
        ).href,
      })),
      options: {
        description: "Discover a restaurant, a designer’s portfolio and an independent journal.",
      },
      title: "Three worlds to explore",
    },
    templateActions: {
      "olive-and-ember": {
        start: {
          href: "https://example.com/studio/templates/restaurant-menu",
          label: "Start from this",
        },
      },
      "orbit-studio": { previewLabel: "View a portfolio" },
    },
  },
  globals: { brand: "platform", mode: "dark" },
  parameters: {
    docs: {
      description: {
        story:
          "Uses the repository Orbit and Signal covers, a substitute restaurant illustration, and example action URLs.",
      },
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  play: async ({ canvas, userEvent }) => {
    const restaurant = within(canvas.getByRole("article", { name: "Olive & Ember" }));
    const primary = restaurant.getByRole("link", { name: "Start from this" });
    const preview = restaurant.getByRole("link", { name: "Preview" });

    await expect(canvas.getAllByRole("article")).toHaveLength(3);
    await expect(restaurant.getByRole("img", { name: "Olive & Ember" })).toBeVisible();
    await expect(primary).toHaveAttribute(
      "href",
      "https://example.com/studio/templates/restaurant-menu",
    );
    primary.focus();
    await userEvent.tab();
    await expect(preview).toHaveFocus();
    await expect(canvas.getByRole("link", { name: "View a portfolio" })).toHaveAttribute(
      "href",
      "https://example.com/orbit-studio",
    );
  },
};
