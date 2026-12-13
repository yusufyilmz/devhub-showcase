import type { Meta, StoryObj } from "@storybook/react-vite";

import { Milestone } from "./Milestone";

const meta = {
  args: {
    body: "Interviewed researchers and librarians.",
    emphasis: "none",
    layout: "column",
    month: "Jan",
    period: "JANUARY 2026",
    railAfter: true,
    showMonth: true,
    title: "Discovery",
  },
  component: Milestone,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-milestone",
  title: "UI Old/Sections/Portfolio And Resume/Timeline/Milestone",
} satisfies Meta<typeof Milestone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ColumnNone: Story = {};

export const ColumnCurrent: Story = {
  args: {
    body: "Interviewed researchers and librarians.",
    emphasis: "current",
    layout: "column",
    month: "Jan",
    period: "JANUARY 2026",
    railAfter: true,
    showMonth: true,
    title: "Discovery",
  },
};

export const RowNone: Story = {
  args: {
    body: "Interviewed researchers and librarians.",
    emphasis: "none",
    layout: "row",
    month: "Jan",
    period: "JANUARY 2026",
    railAfter: true,
    showMonth: true,
    title: "Discovery",
  },
};

export const RowCurrent: Story = {
  args: {
    body: "Interviewed researchers and librarians.",
    emphasis: "current",
    layout: "row",
    month: "Jan",
    period: "JANUARY 2026",
    railAfter: true,
    showMonth: true,
    title: "Discovery",
  },
};
