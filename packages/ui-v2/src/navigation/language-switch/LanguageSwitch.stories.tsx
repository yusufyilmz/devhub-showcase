import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import { LanguageSwitch } from "./LanguageSwitch";

const meta = {
  args: { defaultValue: "en" },
  component: LanguageSwitch,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Language Switch",
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = {};

export const Turkish: Story = { args: { defaultValue: "tr" } };

export const Disabled: Story = { args: { disabled: true } };

export const KeyboardSelection: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Language: English" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(screen.getByRole("menuitemradio", { name: "English" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Türkçe" }));
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Language: Türkçe" })).toHaveFocus(),
    );
  },
};
