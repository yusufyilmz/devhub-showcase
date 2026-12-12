import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { ServicesSection } from "./ServicesSection";

const researchBody =
  "Interviews and usability testing for public services, with a practical research brief your team can use to decide what to design next.";
const shortResearchBody = "Interviews, synthesis, and usability tests.";

const cards = {
  ...sectionStory("services").section,
  items: [
    {
      body: researchBody,
      id: "research",
      title: "Design research",
      url: "",
    },
    {
      body: "Illustrated reports, guides, and publication systems.",
      id: "editorial",
      title: "Editorial design",
      url: "",
    },
  ],
  options: { description: "Independent support for teams working on public services." },
  title: "Design services",
};

const compactCards = {
  ...cards,
  items: cards.items.map((item) =>
    item.id === "research" ? { ...item, body: shortResearchBody } : item,
  ),
};

const fullBleed = { layout: "fullscreen", pageCanvas: true };

const meta = {
  args: { section: cards },
  component: ServicesSection,
  decorators: [
    (Story, context) => (
      <PortfolioStoryFrame fullBleed={context.parameters.pageCanvas === true}>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-services-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Services And Pricing/Services/Services Section",
} satisfies Meta<typeof ServicesSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Design services" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
  },
};
export const Compact: Story = {
  args: { section: { ...cards, options: { ...cards.options, columns: 1 } } },
};
export const Gallery: Story = { args: { section: { ...cards, renderer: "gallery" } } };
export const List: Story = {
  args: { section: { ...compactCards, renderer: "list" } },
  parameters: fullBleed,
};
export const Carousel: Story = {
  args: { section: { ...compactCards, renderer: "carousel" } },
  parameters: fullBleed,
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next items" });
    await userEvent.click(next);
    await expect(next).toHaveFocus();
  },
};
export const Accordion: Story = {
  args: { section: { ...compactCards, renderer: "accordion" } },
  parameters: fullBleed,
  play: async ({ canvas, userEvent }) => {
    const firstItem = canvas.getByText("Design research", { exact: true });
    await userEvent.tab();
    await expect(firstItem).toHaveFocus();
    await userEvent.click(firstItem);
    await expect(canvas.getByText(shortResearchBody)).toBeVisible();
    await userEvent.click(firstItem);
    await expect(canvas.getByText(shortResearchBody)).not.toBeVisible();
  },
};
export const Tabs: Story = {
  args: { section: { ...compactCards, renderer: "tabs" } },
  parameters: fullBleed,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Editorial design" })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Editorial design" })).toBeVisible();
  },
};
export const Turkish: Story = {
  args: {
    language: "tr",
    section: {
      ...cards,
      items: [
        {
          body: "Görüşmeler, saha araştırması ve kullanılabilirlik testleriyle farklı ihtiyaçları görünür kılıyor, sonuçları ekibinizle birlikte önceliklendiriyorum.",
          id: "research",
          title: "Kapsayıcı tasarım araştırması",
          url: "https://example.com/research",
        },
        {
          body: "Karmaşık bilgileri anlaşılır raporlara, rehberlere ve kurumunuzun sürdürebileceği yayın sistemlerine dönüştürüyorum.",
          id: "editorial",
          title: "Editoryal tasarım ve yayın sistemleri",
          url: "",
        },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: /kapsayıcı tasarım araştırması/i }),
    ).toHaveFocus();
  },
};
export const Editorial: Story = {
  args: {
    section: {
      ...cards,
      items: [
        {
          body: "Naming, visual language and guidelines.",
          id: "identity",
          title: "Identity",
          url: "",
        },
        { body: "Websites and product surfaces.", id: "digital", title: "Digital", url: "" },
        { body: "Campaigns and art direction.", id: "direction", title: "Direction", url: "" },
      ],
      options: { layout: "services-editorial" },
      title: "What we do.",
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Identity", "Digital", "Direction"]);
  },
};

export const Packages: Story = {
  args: {
    section: {
      ...cards,
      items: [
        {
          body: "Coordination only",
          details: ["Run sheet", "Supplier contact", "One lead on site"],
          id: "the-day",
          title: "The day",
          url: "",
          value: "from €600",
        },
        {
          body: "Dinner, styled",
          details: ["Flowers and linen", "Candles and place cards", "Set up and clear"],
          id: "the-table",
          title: "The table",
          url: "",
          value: "from €1,400",
        },
        {
          body: "Planning to last dance",
          details: ["Venue search", "Styling", "Two leads on site"],
          id: "the-whole-thing",
          title: "The whole thing",
          url: "",
          value: "by proposal",
        },
      ],
      options: { layout: "services-packages" },
      title: "Three ways to hand it over",
    },
  },
  parameters: fullBleed,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    await expect(canvas.getByText("from €600")).toBeVisible();
    await expect(canvas.getByText("Two leads on site")).toBeVisible();
  },
};

export const ServiceIndex: Story = {
  args: {
    section: {
      ...cards,
      items: [
        {
          body: "Seasonal stems, collected the next morning.",
          id: "flowers",
          period: "Flowers",
          title: "Arches, tables and arms",
          url: "",
        },
        {
          body: "Set before the first guest, cleared after the last.",
          id: "tables",
          period: "Tables",
          title: "Linen, candles and place cards",
          url: "",
        },
        {
          body: "Run sheet and supplier contact.",
          id: "timing",
          period: "Timing",
          title: "One lead on the day",
          url: "",
        },
        {
          body: "By proposal.",
          id: "planning",
          period: "Planning",
          title: "From venue search to last dance",
          url: "",
        },
      ],
      options: {
        description: "Choose individual services for the ceremony, dinner or reception.",
        layout: "services-index",
      },
      title: "À la carte services",
    },
  },
  parameters: fullBleed,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await expect(canvas.getByText("Flowers", { exact: true })).toBeVisible();
  },
};
