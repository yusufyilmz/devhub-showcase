import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SettingsRow } from "./index";

const meta = {
  args: {
    description: "Your pages and the sources you allow.",
    icon: <Settings />,
    title: "Private mode",
  },
  component: SettingsRow,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Forms/Settings Row",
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

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Information", <SettingsRow key="Information" {...args} />],
        [
          "Switch on",
          <SettingsRow
            key="Switch on"
            {...args}
            defaultChecked
            title="Private mode"
            variant="switch"
          />,
        ],
        [
          "Switch off",
          <SettingsRow
            key="Switch off"
            {...args}
            description="Share your recent updates."
            title="Activity sharing"
            variant="switch"
          />,
        ],
        [
          "Disabled switch",
          <SettingsRow
            key="Disabled switch"
            {...args}
            description="Publish your profile to enable this setting."
            disabled
            title="Public profile"
            variant="switch"
          />,
        ],
        [
          "Long copy at narrow width",
          <div className="max-w-64" key="Long copy at narrow width">
            <SettingsRow
              {...args}
              description="Sadece izin verdiğiniz kaynaklar ve sayfalarınız bu ayarla görünür olur."
              title="Özel mod etkin"
              variant="switch"
            />
          </div>,
        ],
      ]}
    />
  ),
};
