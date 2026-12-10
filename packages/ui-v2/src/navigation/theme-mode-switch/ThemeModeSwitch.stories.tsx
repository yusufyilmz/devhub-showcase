import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThemeModeSwitch } from "./ThemeModeSwitch";

const meta = {
  component: ThemeModeSwitch,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Theme Mode Switch",
} satisfies Meta<typeof ThemeModeSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const System: Story = { args: { defaultValue: "system" } };

export const Dark: Story = { args: { defaultValue: "dark" } };

export const Light: Story = { args: { defaultValue: "light" } };
