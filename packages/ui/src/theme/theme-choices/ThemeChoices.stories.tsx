import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ThemeChoices } from "./ThemeChoices";
import type { ThemeChoicesProps } from "./types";

function Demo(props: ThemeChoicesProps) {
  const [value, setValue] = useState(props.value);
  return (
    <div className="mx-auto max-w-lg">
      <ThemeChoices
        {...props}
        onValueChange={(next) => {
          setValue(next);
          props.onValueChange(next);
        }}
        value={value}
      />
    </div>
  );
}

const meta = {
  component: ThemeChoices,
  render: (args) => <Demo {...args} />,
  title: "UI/Theme/Theme Choices",
} satisfies Meta<typeof ThemeChoices>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Tiles: Story = {
  args: {
    label: "Storefront",
    onValueChange: fn(),
    options: [
      {
        description: "Serif headlines",
        label: "Print",
        sampleStyle: { background: "var(--muted)", fontFamily: "serif" },
        value: "print",
      },
      {
        description: "Bold titles",
        label: "Gallery",
        sampleStyle: { color: "var(--primary)", fontWeight: 700 },
        value: "gallery",
      },
    ],
    value: "print",
  },
  play: async ({ args, canvas, userEvent }) => {
    const item = canvas.getByRole("radio", { name: "Gallery" });
    await userEvent.click(item);
    await expect(item).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("gallery");
  },
};

export const Swatches: Story = {
  args: {
    label: "Accent",
    onValueChange: fn(),
    options: [
      { color: "var(--primary)", label: "Brand", value: "brand" },
      { color: "var(--foreground)", label: "Ink", value: "ink" },
    ],
    value: "brand",
    variant: "swatch",
  },
  play: async ({ args, canvas, userEvent }) => {
    const item = canvas.getByRole("radio", { name: "Ink" });
    await userEvent.click(item);
    await expect(item).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("ink");
  },
};
