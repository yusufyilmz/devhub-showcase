import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { ColorPicker, type ColorPickerProps } from "./ColorPicker";

const meta = {
  args: { onChange: fn(), preference: "brand" },
  component: ColorPicker,
  render: function Editable(args) {
    const [value, setValue] = useState<ColorPickerProps["value"]>(args.value);
    return (
      <ColorPicker
        {...args}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
        value={value}
      />
    );
  },
  title: "UI/Theme/Appearance/Pickers/Color Picker",
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Brand: Story = {};

export const Companion: Story = {
  args: { preference: "companion", value: "violet" },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Violet" }));
    await expect(args.onChange).toHaveBeenCalledWith("violet");
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("radio", { name: "Indigo" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Default" }));
    await expect(args.onChange).toHaveBeenLastCalledWith(undefined);
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Brand, Companion, default: meta, Keyboard }} />,
};
