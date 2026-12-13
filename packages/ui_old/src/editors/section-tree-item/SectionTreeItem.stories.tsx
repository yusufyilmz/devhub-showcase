import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionTreeItem } from "./SectionTreeItem";

const meta = {
  args: { detail: "Homepage · Cover section", state: "default", title: "Hero" },
  component: SectionTreeItem,
  decorators: [
    (Story) => (
      <div className="w-[428px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Editors/Section Tree Item",
} satisfies Meta<typeof SectionTreeItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { state: "selected" } };
export const Hidden: Story = { args: { state: "hidden" } };
export const Locked: Story = { args: { state: "locked" } };
export const Dragging: Story = { args: { state: "dragging" } };
export const Focused: Story = { args: { state: "focused" } };
