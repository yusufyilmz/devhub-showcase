import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkillsRenderers } from "./SkillsRenderers";

const meta = {
  args: {
    groups: [
      {
        description: "Prototyping · Interaction design · Design systems",
        id: "1",
        title: "Interfaces",
      },
      {
        description: "Interviews · Usability testing · Synthesis",
        id: "3",
        title: "Research",
      },
      {
        description: "TypeScript · React · Accessibility",
        id: "5",
        title: "Frontend",
      },
      {
        description: "Documentation · Quality checks · Collaboration",
        id: "7",
        title: "Delivery",
      },
    ],
    renderer: "cards",
    title: "Skills",
  },
  component: SkillsRenderers,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-skills-renderers",
  title: "UI Old/Sections/Portfolio And Resume/Skills And Expertise/Skills Renderers",
} satisfies Meta<typeof SkillsRenderers>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cards: Story = {};

export const List: Story = {
  args: {
    groups: [
      {
        description: "Prototyping · Interaction design · Design systems",
        id: "1",
        title: "Interfaces",
      },
      {
        description: "Interviews · Usability testing · Synthesis",
        id: "3",
        title: "Research",
      },
      {
        description: "TypeScript · React · Accessibility",
        id: "5",
        title: "Frontend",
      },
      {
        description: "Documentation · Quality checks · Collaboration",
        id: "7",
        title: "Delivery",
      },
    ],
    renderer: "list",
    title: "Skills",
  },
};

export const Accordion: Story = {
  args: {
    groups: [
      {
        description: "Prototyping · Interaction design · Design systems",
        id: "1",
        title: "Interfaces",
      },
      {
        description: "Interviews · Usability testing · Synthesis",
        id: "3",
        title: "Research",
      },
      {
        description: "TypeScript · React · Accessibility",
        id: "5",
        title: "Frontend",
      },
      {
        description: "Documentation · Quality checks · Collaboration",
        id: "7",
        title: "Delivery",
      },
    ],
    renderer: "accordion",
    title: "Skills",
  },
};
