import type { Meta, StoryObj } from "@storybook/react-vite";

import { Chip } from "./Chip";

const meta = {
  args: { label: "Design", onClick: () => undefined, selected: true },
  argTypes: {
    focused: { control: "boolean" },
    selected: { control: "boolean" },
    variant: {
      control: "select",
      options: ["neutral", "brand", "danger", "info", "success", "warning"],
    },
  },
  component: Chip,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/Chip",
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip label="Design" onClick={() => undefined} selected />
      <Chip label="Code" onClick={() => undefined} selected={false} />
      <Chip focused label="Focused" onClick={() => undefined} />
    </div>
  ),
};
