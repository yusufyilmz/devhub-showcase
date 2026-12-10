import type { Meta, StoryObj } from "@storybook/react-vite";

import { LanguageSwitch } from "./LanguageSwitch";

const meta = {
  args: { defaultValue: "en" },
  component: LanguageSwitch,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/LanguageSwitch",
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {};

export const Turkish: Story = { args: { defaultValue: "tr" } };

export const Disabled: Story = { args: { disabled: true } };
