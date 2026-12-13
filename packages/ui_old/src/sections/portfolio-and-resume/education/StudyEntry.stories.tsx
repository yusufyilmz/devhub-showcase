import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudyEntry } from "./StudyEntry";

const meta = {
  args: {
    body: "Studied design research and prototyping.",
    layout: "wide",
    period: "2020–2022",
    title: "MA in Interaction Design",
  },
  component: StudyEntry,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-studyentry",
  title: "UI Old/Sections/Portfolio And Resume/Education/Study Entry",
} satisfies Meta<typeof StudyEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};

export const Narrow: Story = {
  args: {
    body: "Studied design research and prototyping.",
    layout: "narrow",
    period: "2020–2022",
    title: "MA in Interaction Design",
  },
};
