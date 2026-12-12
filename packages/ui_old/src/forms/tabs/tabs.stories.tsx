import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function AccountTabs({
  longLabel = false,
  ...props
}: {
  longLabel?: boolean;
  defaultValue: string;
  orientation: "horizontal" | "vertical";
  variant: "default" | "line";
}) {
  const { variant, ...root } = props;
  return (
    <Tabs className="w-full min-w-0" {...root}>
      <TabsList
        aria-label="Settings"
        className={longLabel ? "max-w-[230px]" : undefined}
        variant={variant}
      >
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger className={longLabel ? "max-w-[84px]" : undefined} value="security">
          {longLabel ? "Güvenlik ve oturum açma ayarları" : "Security"}
        </TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent className="min-w-0 text-sm" value="account">
        <strong>Account settings</strong>
        <p className="text-muted-foreground">Update your profile and preferences.</p>
      </TabsContent>
      <TabsContent className="min-w-0 text-sm" value="security">
        <strong>Security settings</strong>
        <p className="text-muted-foreground">Manage your password and sign-in.</p>
      </TabsContent>
    </Tabs>
  );
}

const meta = {
  args: { defaultValue: "account", orientation: "horizontal", variant: "default" },
  component: AccountTabs,
  title: "UI Old/Forms/Tabs",
} satisfies Meta<typeof AccountTabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedCombinations: Story = {
  render: () => (
    <div className="grid w-full max-w-[332px] gap-md">
      {(["horizontal", "vertical"] as const).flatMap((orientation) =>
        (["default", "line"] as const).flatMap((variant) =>
          ["account", "security"].map((value) => (
            <AccountTabs
              defaultValue={value}
              key={`${orientation}-${variant}-${value}`}
              orientation={orientation}
              variant={variant}
            />
          )),
        ),
      )}
    </div>
  ),
};

export const LongLabel: Story = {
  args: { defaultValue: "account", longLabel: true, orientation: "horizontal", variant: "default" },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[332px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const account = canvas.getByRole("tab", { name: "Account" });
    account.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(
      canvas.getByRole("tab", { name: "Güvenlik ve oturum açma ayarları" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Security settings");
  },
};
