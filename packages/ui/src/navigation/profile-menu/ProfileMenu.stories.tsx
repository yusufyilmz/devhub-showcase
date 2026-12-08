import type { Meta, StoryObj } from "@storybook/react-vite";
import { CreditCard, Folders, Pencil } from "lucide-react";
import { expect, within } from "storybook/test";

import { ProfileMenu, ProfileMenuIdentity } from "./ProfileMenu";

const groups = [
  {
    id: "portfolio",
    items: [
      { href: "/portfolio", icon: Folders, label: "My portfolio" },
      { href: "/edit", icon: Pencil, label: "Edit profile" },
    ],
    label: "Portfolio",
  },
  {
    id: "billing",
    items: [{ href: "/billing", icon: CreditCard, label: "Plan and billing" }],
  },
];

function Example({ layout, width = 560 }: { layout?: "compact" | "full"; width?: number }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        maxWidth: width,
        padding: 24,
        width: "100%",
      }}
    >
      <ProfileMenu
        groups={groups}
        initials="AY"
        layout={layout}
        signOut={{ onSignOut: () => undefined }}
        subtitle="@ada"
        title="My profile"
      />
    </div>
  );
}

const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI/Navigation/Profile Menu",
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };
export const FullTrigger: Story = { args: { layout: "full" } };

const photo = new URL(
  "../../../../../apps/my-dev-studio/public/android_icon_yusuf.png",
  import.meta.url,
).href;

export const ImageAndFallback: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Compact account" });
    await userEvent.click(trigger);
    const menu = within(canvasElement.ownerDocument.body).getByRole("menu");
    await expect(within(menu).getByText("Alex Morgan")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveFocus();
  },
  render: () => (
    <div className="flex flex-wrap items-start gap-md">
      <ProfileMenu
        avatarSrc={photo}
        groups={groups}
        initials="AY"
        layout="full"
        menuLabel="Full account"
        subtitle="Pro plan"
        title="Alex Morgan"
      />
      <ProfileMenu
        avatarSrc={photo}
        groups={groups}
        initials="AY"
        menuLabel="Compact account"
        subtitle="Pro plan"
        title="Alex Morgan"
      />
      <ProfileMenuIdentity
        avatarSrc={photo}
        initials="AY"
        subtitle="Pro plan"
        title="Alex Morgan"
      />
      <ProfileMenuIdentity initials="AY" subtitle="Pro plan" title="Alex Morgan" />
    </div>
  ),
};
