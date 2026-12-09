import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { AwardsSection } from "./AwardsSection";

const meta = {
  args: sectionStory("awards"),
  component: AwardsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Awards Section",
} satisfies Meta<typeof AwardsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  globals: { brand: "platform", mode: "dark" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Awards and recognition" });
    const award = canvas.getByRole("listitem");
    const year = canvas.getByText("2025");
    const title = canvas.getByRole("heading", { name: "Community Design Prize" });
    await expect(award).toHaveTextContent("Recognized for the Atlas public research dashboard.");
    await expect(year.compareDocumentPosition(title)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    const list = region.querySelector<HTMLElement>(".award-rows");
    if (!list) throw new Error("The awards list is missing its content container.");

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(list).containerType !== "inline-size") return;
    await expect(getComputedStyle(award).borderBlockStartWidth).toBe("1px");
    try {
      for (const [width, stack] of [
        [1312, false],
        [704, false],
        [335, true],
      ] as const) {
        list.style.width = `${width}px`;
        const titleBelowYear =
          title.getBoundingClientRect().top >= year.getBoundingClientRect().bottom;
        await expect(titleBelowYear, `Award date and title with ${width}px of content`).toBe(stack);
      }
    } finally {
      list.style.removeProperty("width");
    }
  },
};
export const Compact: Story = { args: sectionStory("awards", "compact") };
export const Empty: Story = { args: sectionStory("awards", "empty") };

export const ListRenderer: Story = {
  args: { section: { ...meta.args.section, renderer: "list" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Community Design Prize" })).toBeVisible();
    await expect(canvas.getByText("2025")).toBeVisible();
    await expect(canvas.queryByRole("listitem")).toBeNull();
  },
};
