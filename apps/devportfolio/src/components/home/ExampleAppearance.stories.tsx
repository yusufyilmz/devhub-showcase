import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ThemeSettingsToggle } from "@mystudio/ui/theme/controls";

import { ExampleAppearance } from "./ExampleAppearance";

const meta = {
  args: { children: <ThemeSettingsToggle /> },
  component: ExampleAppearance,
} satisfies Meta<typeof ExampleAppearance>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Paper: Story = {
  args: { appearance: { accent: "violet", defaultTheme: "light", theme: "paper" } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Appearance controls" }));
    await userEvent.click(canvas.getByRole("button", { name: "Switch to dark theme" }));
    await expect(canvas.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
  },
};
export const Graphite: Story = {
  args: { appearance: { accent: "emerald", defaultTheme: "dark", theme: "graphite" } },
};
