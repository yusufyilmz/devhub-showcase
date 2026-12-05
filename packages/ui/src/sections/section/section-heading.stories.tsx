import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionHeading } from "./section-heading";

const meta = {
  args: {
    description: "Fictional case studies in research, identity and publishing.",
    eyebrow: "SELECTED WORK",
    id: "selected-work",
    level: 2,
    title: "Projects that made things clearer",
  },
  component: SectionHeading,
  tags: ["autodocs"],
} satisfies Meta<typeof SectionHeading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {};
export const DisplaySmall: Story = { args: { variant: "display-sm" } };
export const Display: Story = { args: { variant: "display" } };
export const DisplayLarge: Story = { args: { variant: "display-lg" } };
export const Turkish: Story = {
  args: {
    description: "Araştırma, kimlik ve yayıncılık üzerine örnek projeler.",
    title: "Farklı fikirler. Farklı dünyalar.",
    variant: "display-lg",
  },
};
