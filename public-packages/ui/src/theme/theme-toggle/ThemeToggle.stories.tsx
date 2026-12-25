import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { type ResolvedTheme, ThemeContext } from "../provider/theme-context";
import { ThemeToggle } from "./ThemeToggle";

function ThemeExample() {
  const [mode, setMode] = useState<ResolvedTheme>("dark");

  return (
    <ThemeContext.Provider
      value={{ mode, toggle: () => setMode(mode === "dark" ? "light" : "dark") }}
    >
      <ThemeToggle />
    </ThemeContext.Provider>
  );
}

const meta = {
  component: ThemeToggle,
  render: () => <ThemeExample />,
  title: "UI/Navigation/Theme Toggle",
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Appearance controls" }));
    await userEvent.click(canvas.getByRole("button", { name: "Switch to light theme" }));
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Switch to dark theme" })).toBeVisible(),
    );
  },
};

export const Settings: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Appearance controls" }));
    await userEvent.click(canvas.getByRole("button", { name: "Theme settings" }));
    await waitFor(() =>
      expect(screen.getByRole("dialog", { name: "Make yourself at home" })).toBeVisible(),
    );
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Settings }} />,
};
