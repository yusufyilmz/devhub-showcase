import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen } from "storybook/test";

import { profile } from "@internal/types";

import { CvSettingsEditor } from "./CvSettingsEditor";

const meta = {
  args: { onChange: fn(), profile },
  component: CvSettingsEditor,
  tags: ["autodocs"],
  title: "Studio/cv-settings-editor/CvSettingsEditor",
} satisfies Meta<typeof CvSettingsEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole("combobox", { name: "Page size" });
    await expect(field).toBeVisible();
    await userEvent.click(field);
    await userEvent.click(await screen.findByRole("option", { name: "US Letter" }));
    await expect(args.onChange).toHaveBeenCalledWith(
      expect.objectContaining({ cvSettings: expect.objectContaining({ pageSize: "LETTER" }) }),
    );
  },
};

export const ContactHidden: Story = {
  args: {
    profile: { ...profile, cvFields: { ...profile.cvFields, email: false, phone: false } },
  },
  play: async ({ args, canvas, userEvent }) => {
    const email = canvas.getByRole("checkbox", { name: "Include email" });
    await expect(email).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Include phone" })).not.toBeChecked();
    await userEvent.click(email);
    await expect(args.onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        cvFields: expect.objectContaining({ email: true, phone: false }),
        cvSettings: expect.objectContaining({ showEmail: true }),
      }),
    );
  },
};
