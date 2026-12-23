import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { LookPicker } from "./LookPicker";

const meta = {
  args: { onChange: fn(), value: "warm" },
  component: LookPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1535-15538",
    },
  },
  render: function Editable(args) {
    const [value, setValue] = useState(args.value);
    return (
      <LookPicker
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        value={value}
      />
    );
  },
  title: "UI/Editors/Look Picker",
} satisfies Meta<typeof LookPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Warm: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("group")).toHaveClass("shadow-md");
    await userEvent.click(canvas.getByText("Fresh"));
    await expect(canvas.getByRole("radio", { name: "Fresh" })).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith("fresh");
  },
};
export const Fresh: Story = { args: { value: "fresh" } };
export const Calm: Story = { args: { value: "calm" } };
export const Violet: Story = { args: { value: "violet" } };
export const Mono: Story = { args: { value: "mono" } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Calm, default: meta, Fresh, Mono, Violet, Warm }} />,
};
