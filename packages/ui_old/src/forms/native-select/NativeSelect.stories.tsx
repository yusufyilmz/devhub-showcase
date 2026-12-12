import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { NativeSelect, NativeSelectOption } from "./native-select";

const meta = {
  component: NativeSelect,
  parameters: { layout: "centered" },
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NarrowLocalized: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("combobox", { name: "Arayüz dili" });
    await userEvent.selectOptions(field, "en");
    await expect(field).toHaveValue("en");
    await userEvent.selectOptions(field, "tr");
    await expect(canvas.getByRole("combobox", { name: "Unavailable language" })).toBeDisabled();
    await expect(canvas.getByRole("combobox", { name: "Required language" })).toBeInvalid();
  },
  render: () => (
    <div className="grid w-49 max-w-full gap-sm">
      <NativeSelect aria-label="Arayüz dili" defaultValue="tr" size="sm">
        <NativeSelectOption value="tr">
          Türkçe · Uluslararası portfolyo ve yayın ayarları
        </NativeSelectOption>
        <NativeSelectOption value="en">English</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-invalid aria-label="Required language" defaultValue="" required>
        <NativeSelectOption disabled value="">
          Choose a language
        </NativeSelectOption>
        <NativeSelectOption value="en">English</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Unavailable language" disabled>
        <NativeSelectOption value="en">English</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
};
