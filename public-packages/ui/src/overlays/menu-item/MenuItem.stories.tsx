import type { Meta, StoryObj } from "@storybook/react-vite";
import { CreditCard, LogOut, Settings } from "lucide-react";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { MenuItem } from "./MenuItem";

const meta = {
  component: MenuItem,
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <div className="w-60">
          <Story />
        </div>
      ),
  ],
  tags: ["autodocs"],
  title: "UI/Overlays/Menu Item",
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj;

const selectSettings = fn();

export const Standard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: /Edit settings/ })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(selectSettings).toHaveBeenCalledOnce();
  },
  render: () => (
    <MenuItem icon={<Settings />} onClick={selectSettings} shortcut="⌘,">
      Edit settings
    </MenuItem>
  ),
};

export const RoundedLink: Story = {
  render: () => (
    <MenuItem density="comfortable" href="#billing" icon={<CreditCard />} presentation="rounded">
      Billing
    </MenuItem>
  ),
};

export const RoundedWrappedFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(
      canvas.getByRole("link", { name: "Manage portfolio visibility and account preferences" }),
    ).toHaveFocus();
  },
  render: () => (
    <MenuItem href="#settings" icon={<Settings />} presentation="rounded" state="focus">
      Manage portfolio visibility and account preferences
    </MenuItem>
  ),
};

export const Destructive: Story = {
  render: () => (
    <MenuItem icon={<LogOut />} presentation="rounded" state="destructive">
      Sign out
    </MenuItem>
  ),
};

export const Disabled: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Edit settings" })).toBeDisabled();
  },
  render: () => <MenuItem state="disabled">Edit settings</MenuItem>,
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Standard",
          <MenuItem icon={<Settings aria-hidden />} key="standard" shortcut="⌘,">
            Edit settings
          </MenuItem>,
        ],
        [
          "Rounded link",
          <MenuItem
            density="comfortable"
            href="#billing"
            icon={<CreditCard aria-hidden />}
            key="rounded-link"
            presentation="rounded"
          >
            Billing
          </MenuItem>,
        ],
        [
          "Hover",
          <MenuItem key="hover" state="hover">
            Manage preferences
          </MenuItem>,
        ],
        [
          "Focus",
          <MenuItem
            href="#settings"
            icon={<Settings aria-hidden />}
            key="focus"
            presentation="rounded"
            state="focus"
          >
            Manage portfolio visibility and account preferences
          </MenuItem>,
        ],
        [
          "Destructive",
          <MenuItem
            icon={<LogOut aria-hidden />}
            key="destructive"
            presentation="rounded"
            state="destructive"
          >
            Sign out
          </MenuItem>,
        ],
        [
          "Disabled",
          <MenuItem key="disabled" state="disabled">
            Edit account
          </MenuItem>,
        ],
      ]}
    />
  ),
};
