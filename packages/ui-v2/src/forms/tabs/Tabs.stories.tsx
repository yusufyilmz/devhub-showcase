import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const meta = {
  args: { defaultValue: "account" },
  component: Tabs,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Forms/Tabs",
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function SettingsTabs({
  defaultValue = "account",
  orientation = "horizontal",
  variant = "default",
}: {
  defaultValue?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
}) {
  return (
    <Tabs defaultValue={defaultValue} orientation={orientation}>
      <TabsList aria-label="Settings sections" variant={variant}>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p className="text-sm text-foreground">Update your profile and preferences.</p>
      </TabsContent>
      <TabsContent value="security">
        <p className="text-sm text-foreground">Manage your password and sign-in.</p>
      </TabsContent>
    </Tabs>
  );
}

export const Default: Story = { render: () => <SettingsTabs /> };

export const SecondTabSelected: Story = { render: () => <SettingsTabs defaultValue="security" /> };

export const LineVariant: Story = { render: () => <SettingsTabs variant="line" /> };

export const Vertical: Story = { render: () => <SettingsTabs orientation="vertical" /> };

export const LongLabel: Story = {
  render: () => (
    <Tabs defaultValue="one">
      <TabsList aria-label="Long labels">
        <TabsTrigger value="one">Hesap ayarları ve profil tercihleri</TabsTrigger>
        <TabsTrigger value="two">Güvenlik</TabsTrigger>
      </TabsList>
      <TabsContent value="one">
        <p className="text-sm text-foreground">Profil tercihleri.</p>
      </TabsContent>
      <TabsContent value="two">
        <p className="text-sm text-foreground">Güvenlik ayarları.</p>
      </TabsContent>
    </Tabs>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const account = canvas.getByRole("tab", { name: "Account" });
    await userEvent.click(account);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Security" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
  render: () => <SettingsTabs />,
};
