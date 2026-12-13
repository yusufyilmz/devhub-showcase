import type { Meta, StoryObj } from "@storybook/react-vite";

import { CategoryCard } from "./CategoryCard";

const meta = {
  args: {
    skills: [
      {
        id: "testing",
        name: "Testing",
      },
      {
        id: "accessibility",
        name: "Accessibility",
      },
    ],
    title: "Platform & quality",
  },
  component: CategoryCard,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-portfolio-and-resume-skills-category-card",
  title: "UI Old/Sections/Portfolio And Resume/Skills And Expertise/Skills Section/Category Card",
} satisfies Meta<typeof CategoryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Platform: Story = {};
