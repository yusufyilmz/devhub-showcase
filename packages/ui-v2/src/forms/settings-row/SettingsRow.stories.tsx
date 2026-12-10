import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";

import { SettingsRow } from "./index";

const meta = {
  args: {
    description: "Your pages and the sources you allow.",
    icon: <Settings />,
    title: "Private mode",
  },
  component: SettingsRow,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Settings Row",
} satisfies Meta<typeof SettingsRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Information: Story = {
  render: (args) => (
    <div className="max-w-110">
      <SettingsRow {...args} />
    </div>
  ),
};

export const Switch: Story = {
  render: (args) => (
    <div className="max-w-110">
      <SettingsRow {...args} defaultChecked variant="switch" />
    </div>
  ),
};

export const SwitchOff: Story = {
  render: (args) => (
    <div className="max-w-110">
      <SettingsRow {...args} defaultChecked={false} variant="switch" />
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <div className="max-w-110">
      <SettingsRow {...args} disabled variant="switch" />
    </div>
  ),
};

export const NarrowWithLongCopy: Story = {
  render: (args) => (
    <div className="max-w-64">
      <SettingsRow
        {...args}
        description="Sadece izin verdiğiniz kaynaklar ve sayfalarınız bu ayarla görünür olur."
        title="Özel mod etkin"
        variant="switch"
      />
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("switch", { name: "Private mode" });
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
  },
  render: (args) => (
    <div className="max-w-110">
      <SettingsRow {...args} defaultChecked={false} variant="switch" />
    </div>
  ),
};
