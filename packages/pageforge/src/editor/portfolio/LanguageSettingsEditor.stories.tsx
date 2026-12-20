import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen } from "storybook/test";

import { profile } from "@internal/types";

import { LanguageSettingsEditor } from "./LanguageSettingsEditor";

const meta = {
  component: LanguageSettingsEditor,
} satisfies Meta<typeof LanguageSettingsEditor>;
export default meta;

export const IndependentLanguages: StoryObj<typeof meta> = {
  args: { onChange: fn(), profile: { ...profile, cvLanguage: "tr", portfolioLanguage: "en" } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Portfolio language" }));
    await userEvent.click(await screen.findByRole("option", { name: "Español" }));
    await expect(args.onChange).toHaveBeenCalledWith({ ...args.profile, portfolioLanguage: "es" });
  },
};
