import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ThemeScope } from "../../theme/theme-scope";
import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";

const meta = {
  component: ProfileMenuBackdrop,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Profile Menu/Profile Menu Backdrop",
} satisfies Meta<typeof ProfileMenuBackdrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="relative h-60 w-full max-w-80 overflow-hidden rounded-2xl border border-border bg-card">
      <ProfileMenuBackdrop {...args} />
    </div>
  ),
};

function BackdropExample({ mode }: { mode: "light" | "dark" }) {
  return (
    <ThemeScope
      className="relative h-60 w-full max-w-80 overflow-hidden rounded-2xl border border-border bg-card"
      mode={mode}
    >
      <ProfileMenuBackdrop />
    </ThemeScope>
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Light", <BackdropExample key="light" mode="light" />],
        ["Dark", <BackdropExample key="dark" mode="dark" />],
      ]}
    />
  ),
};
