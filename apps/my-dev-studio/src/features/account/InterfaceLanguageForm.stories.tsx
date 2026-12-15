import type { Meta, StoryObj } from "@storybook/react-vite";

import type { LocaleSaveState } from "@/features/account/locale/save-account-locale";

import { InterfaceLanguageForm } from "./InterfaceLanguageForm";

const meta = {
  args: { action: async (): Promise<LocaleSaveState> => ({ saved: true }), locale: "en" },
  component: InterfaceLanguageForm,
  title: "Apps/My Dev Studio/Views/Studio/Interface Language Form",
} satisfies Meta<typeof InterfaceLanguageForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AccountSettings: Story = {};
export const Turkish: Story = { args: { locale: "tr" } };
export const HeaderSwitch: Story = { args: { compact: true } };
export const SaveFailure: Story = {
  args: { action: async () => ({ error: "save" }), locale: "tr" },
};
