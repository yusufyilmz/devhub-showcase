import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ServicesSection } from "./ServicesSection";

const researchBody =
  "Interviews and usability testing for public services, with a practical research brief your team can use to decide what to design next.";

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

const meta = {
  args: { section: cards },
  component: ServicesSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Services Section",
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
export const List: Story = { args: { section: { ...cards, renderer: "list" } } };
export const Carousel: Story = {
  args: { section: { ...cards, renderer: "carousel" } },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next items" });
    await userEvent.click(next);
    await expect(next).toHaveFocus();
  },
};
export const Accordion: Story = {
  args: { section: { ...cards, renderer: "accordion" } },
  play: async ({ canvas, userEvent }) => {
    const firstItem = canvas.getByText("Design research", { exact: true });
    await userEvent.tab();
    await expect(firstItem).toHaveFocus();
    await userEvent.click(firstItem);
    await expect(canvas.getByText(researchBody)).toBeVisible();
    await userEvent.click(firstItem);
    await expect(canvas.getByText(researchBody)).not.toBeVisible();
  },
};
export const Tabs: Story = {
  args: { section: { ...cards, renderer: "tabs" } },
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
export const Empty: Story = { args: sectionStory("services", "empty") };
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
