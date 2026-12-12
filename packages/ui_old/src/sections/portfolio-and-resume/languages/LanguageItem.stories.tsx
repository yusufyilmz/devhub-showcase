import type { Meta, StoryObj } from "@storybook/react-vite";

import { LanguageItem } from "./LanguageItem";

const meta = {
  args: {
    language: "Turkish",
    level: "Native",
  },
  component: LanguageItem,
  globals: { brand: "platform", mode: "dark" },
  id: "ui-old-sections-portfolio-and-resume-languages-item",
  title: "UI Old/Sections/Portfolio And Resume/Languages/Language Item",
} satisfies Meta<typeof LanguageItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Native: Story = {};
