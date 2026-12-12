import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TabsSection } from "./TabsSection";

const section = {
  ...sectionStory("tabs").section,
  items: [
    {
      body: "Help readers find the right report without knowing its title.",
      id: "brief",
      imageUrl: "/examples/atlas-interface.svg",
      period: "The brief",
      title: "Brief",
      url: "",
    },
    {
      body: "Group reports around readers’ questions and test the index with a paper prototype.",
      id: "process",
      imageUrl: "/examples/atlas-interface.svg",
      period: "Design process",
      title: "Process",
      url: "",
    },
    {
      body: "Bring every report into one searchable index with a clear subject and source.",
      id: "outcome",
      imageUrl: "/examples/atlas-interface.svg",
      period: "The outcome",
      title: "Outcome",
      url: "",
    },
  ],
  options: { description: "How a public research archive took shape." },
  title: "Atlas case study",
};

const meta = {
  args: { eyebrow: "Project dossier", section },
  component: TabsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-tabs-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Structure And Composition/Tabbed Section/Tabs Section",
} satisfies Meta<typeof TabsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const brief = canvas.getByRole("tab", { name: "Brief" });
    const outcome = canvas.getByRole("tab", { name: "Outcome" });
    await expect(brief).toHaveAttribute("aria-selected", "true");
    await userEvent.tab();
    await expect(brief).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(outcome).toHaveFocus();
    await expect(outcome).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Outcome" })).toBeVisible();
  },
};
export const Process: Story = { args: { defaultSelectedItemId: "process" } };
export const Outcome: Story = { args: { defaultSelectedItemId: "outcome" } };
export const Compact: Story = { args: sectionStory("tabs", "compact") };
