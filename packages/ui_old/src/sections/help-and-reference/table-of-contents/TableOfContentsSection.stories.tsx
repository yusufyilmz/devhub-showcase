import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { TableOfContentsSection } from "./TableOfContentsSection";

const section = sectionStory("table-of-contents").section;
const anchors = [
  { id: section.id, title: "On this page" },
  { id: "selected-work", title: "Selected work" },
  { id: "about", title: "About" },
  { id: "services", title: "Services" },
  { id: "contact", title: "Contact" },
];

const meta = {
  args: { anchors, section },
  component: TableOfContentsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-table-of-contents-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Help And Reference/Table Of Contents/Table Of Contents Section",
} satisfies Meta<typeof TableOfContentsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await expect(canvas.queryByRole("link", { name: "On this page" })).toBeNull();
    const first = canvas.getByRole("link", { name: "Selected work" });
    await expect(first).toHaveAttribute("href", "#selected-work");
    await userEvent.tab();
    await expect(first).toHaveFocus();
  },
};
export const Compact: Story = { args: sectionStory("table-of-contents", "compact") };
