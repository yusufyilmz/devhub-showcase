import type { Meta, StoryObj } from "@storybook/react-vite";

import { RoleEntry } from "./RoleEntry";

const meta = {
  args: {
    body: "Led the redesign of a public research archive.",
    employer: "Atlas Lab",
    layout: "wide",
    period: "2024–PRESENT",
    railAbove: true,
    railBelow: true,
    role: "Design lead",
    showEmployer: true,
  },
  component: RoleEntry,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-roleentry",
  title: "UI Old/Sections/Portfolio And Resume/Experience/Role Entry",
} satisfies Meta<typeof RoleEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};

export const Narrow: Story = {
  args: {
    body: "Led the redesign of a public research archive.",
    employer: "Atlas Lab",
    layout: "narrow",
    period: "2024–PRESENT",
    railAbove: false,
    railBelow: true,
    role: "Design lead",
    showEmployer: false,
  },
};
