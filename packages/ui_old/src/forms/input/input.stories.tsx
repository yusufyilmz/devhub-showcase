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
  title: "UI Old/Forms/Input",
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {};
export const Comfortable: Story = { args: { density: "comfortable" } };

export const ApprovedStates: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["default", "portfolio"] as const).map((size) => (
        <div
          className="grid gap-sm"
          key={size}
          style={{ maxWidth: size === "default" ? 220 : 248 }}
        >
          <Input aria-label={`Empty ${size} input`} placeholder="Project name" size={size} />
          <Input
            aria-label={`Filled ${size} input`}
            defaultValue="Uluslararası portfolyo ve yaratıcı çalışma arşivi"
            size={size}
          />
          <Input
            aria-invalid
            aria-label={`Invalid ${size} input`}
            defaultValue="Untitled project"
            size={size}
          />
          <Input
            aria-label={`Disabled ${size} input`}
            defaultValue="Project name"
            disabled
            size={size}
          />
        </div>
      ))}
    </div>
  ),
};
