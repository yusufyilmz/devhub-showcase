import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createEmptyProfile } from "@internal/types";

import { SectionSettingsEditor } from "./SectionSettingsEditor";

const meta = {
  args: { onChange: fn(), profile: createEmptyProfile({ email: "studio@example.test" }) },
  component: SectionSettingsEditor,
  title: "PageForge/Portfolio/Section Editors/Section Settings Editor",
} satisfies Meta<typeof SectionSettingsEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ChooseSection: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Experience" }));
    await expect(canvas.getByRole("region", { name: "Experience section settings" })).toBeVisible();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
};

export const Inline: Story = {
  args: { initialSection: "experience" },
};
