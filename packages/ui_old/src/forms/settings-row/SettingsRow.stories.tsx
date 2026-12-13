import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { expect, userEvent } from "storybook/test";

import { SettingsRow } from "./SettingsRow";

const meta = { component: SettingsRow, title: "UI Old/Forms/Settings Row" } satisfies Meta<
  typeof SettingsRow
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Information: Story = {
  args: {
    description: "Manage your workspace preferences.",
    icon: <Settings />,
    title: "Workspace settings",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[440px]">
        <Story />
      </div>
    ),
  ],
};

export const SwitchOn: Story = {
  args: {
    defaultChecked: true,
    description: "Receive a reminder when a draft is ready to publish.",
    title: "Draft reminders",
    variant: "switch",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[440px]">
        <Story />
      </div>
    ),
  ],
};

export const NarrowSwitchOff: Story = {
  args: {
    description: "Yalnızca seçtiğiniz takvimlerin uygunluk durumunu paylaş.",
    title: "Takvim kullanılabilirliğini yanıtlara ekle",
    variant: "switch",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[270px]" lang="tr">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const control = canvas.getByRole("switch", {
      name: "Takvim kullanılabilirliğini yanıtlara ekle",
    });
    await expect(control).toHaveAttribute("aria-checked", "false");
    await userEvent.tab();
    await expect(control).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(control).toHaveAttribute("aria-checked", "true");
  },
};
