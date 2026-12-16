import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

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
  play: async ({ canvas, userEvent }) => {
    const language = canvas.getByRole("combobox", { name: "Arayüz dili" });
    await userEvent.click(language);
    await userEvent.click(await screen.findByRole("option", { name: "English" }));
    await expect(language).toHaveTextContent("English");
    await waitFor(() => expect(getComputedStyle(language).pointerEvents).not.toBe("none"));
    await userEvent.click(canvas.getByRole("button", { name: "Dili kaydet" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "Dil kaydedilemedi. Tekrar deneyin.",
    );
  },
};
