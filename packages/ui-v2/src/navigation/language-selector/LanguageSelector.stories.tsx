import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { LanguageSelector } from "./LanguageSelector";

const options = [
  { label: "English", value: "en" },
  { label: "Türkçe", value: "tr" },
];

const meta = {
  args: { options, value: "en" },
  component: LanguageSelector,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/LanguageSelector",
} satisfies Meta<typeof LanguageSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <LanguageSelector {...args} onValueChange={setValue} value={value} />;
  },
};

export const Disabled: Story = { args: { disabled: true } };
