import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../../storybook/section-story";
import { AboutSection } from "./AboutSection";

const meta = {
  args: sectionStory("about"),
  component: AboutSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-about-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Introduction And Identity/About/About Section",
} satisfies Meta<typeof AboutSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("about", "compact") };

export const EditorialProfile: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: meta.args.section.items.map((item) => ({
        ...item,
        imageUrl: "/examples/atlas-interface.svg",
        value: "Atlas / Interface study",
      })),
      options: { ...meta.args.section.options, layout: "about-editorial" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "How I work" })).toBeVisible();
    await expect(canvas.getByText("Atlas / Interface study")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "How I work" })).toBeVisible();
  },
};

export const FieldNotes: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [
        {
          body: "Talk with the people who will use the service.",
          id: "listen",
          period: "Listen",
          title: "Start with interviews",
          url: "",
        },
        {
          body: "Turn one early finding into a small, testable design.",
          id: "make",
          period: "Make",
          title: "Prototype the idea",
          url: "",
        },
        {
          body: "Watch someone use the prototype.",
          id: "refine",
          period: "Refine",
          title: "Test in context",
          url: "",
        },
      ],
      options: { description: "Field notes / Design practice", layout: "about-field-notes" },
      title: "Good design starts in the field.",
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Good design starts in the field." }),
    ).toBeVisible();
    const steps = canvas.getAllByRole("listitem");
    await expect(steps).toHaveLength(3);
    await expect(steps[0]).toHaveTextContent("01 / Listen");
    await expect(steps[2]).toHaveTextContent("03 / Refine");
  },
};
