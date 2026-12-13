import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { Languages } from "./Languages";

const meta = {
  args: {
    languages: [
      { id: "turkish", language: "Turkish", proficiency: "Native" },
      { id: "english", language: "English", proficiency: "Fluent" },
      { id: "spanish", language: "Spanish", proficiency: "Intermediate" },
    ],
    title: "Languages",
  },
  component: Languages,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-resume-languages",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Portfolio And Resume/Languages",
} satisfies Meta<typeof Languages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cards: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Languages" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByRole("heading", { name: "Spanish" })).toBeVisible();
    await expect(canvas.getByText("Intermediate")).toBeVisible();
  },
};
