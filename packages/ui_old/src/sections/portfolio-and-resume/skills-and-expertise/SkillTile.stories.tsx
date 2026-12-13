import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkillTile } from "./SkillTile";

const meta = {
  args: {
    body: "Typed prototypes and interactive examples.",
    layout: "wide",
    mark: "TS",
    showMark: true,
    title: "TypeScript",
  },
  component: SkillTile,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-skilltile",
  title: "UI Old/Sections/Portfolio And Resume/Skills And Expertise/Skill Tile",
} satisfies Meta<typeof SkillTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};

export const Narrow: Story = {
  args: {
    body: "Typed prototypes and interactive examples.",
    layout: "narrow",
    mark: "TS",
    showMark: true,
    title: "TypeScript",
  },
};

export const WithoutMark: Story = {
  args: {
    body: "Typed prototypes and interactive examples.",
    mark: "TS",
    showMark: false,
    title: "TypeScript",
  },
};
