import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageLanguage } from "./PageLanguage";

const meta = {
  args: { locale: "en", saveLocaleAction: async () => ({ saved: true }) },
  component: PageLanguage,
} satisfies Meta<typeof PageLanguage>;
export default meta;
type Story = StoryObj<typeof PageLanguage>;
export const Field: Story = {};
export const Compact: Story = { args: { compact: true, locale: "tr" } };
export const SaveError: Story = {
  args: { saveLocaleAction: async () => ({ error: "save" as const }) },
};
