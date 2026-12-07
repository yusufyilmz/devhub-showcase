import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "./input";

const meta = {
  args: { "aria-label": "Project name", placeholder: "Project name" },
  component: Input,
  decorators: [
    (Story) => (
      <div className="max-w-[19.375rem]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Forms/Input",
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};
export const Comfortable: Story = { args: { density: "comfortable" } };
