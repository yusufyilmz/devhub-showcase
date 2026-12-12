import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { LanguageSwitch } from "./language-switch";

const meta = {
  args: {
    hrefs: { en: "/", tr: "/tr" },
    label: "Switch language",
    locale: "en",
    saveLocale: fn(),
  },
  component: LanguageSwitch,
  title: "UI Old/Navigation/Language Switch",
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = { args: { locale: "en" } };
export const Turkish: Story = { args: { locale: "tr" } };
export const SignedIn: Story = { args: { locale: "en", saveLocale: fn() } };
