import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionNavigatorItem } from "./SectionNavigatorItem";

const meta = {
  args: { children: "Projects", href: "#projects" },
  component: SectionNavigatorItem,
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Section Navigator/Section Navigator Item",
} satisfies Meta<typeof SectionNavigatorItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { state: "active" } };

export const Preview: Story = { args: { state: "preview" } };

export const Focus: Story = { args: { state: "focus" } };
