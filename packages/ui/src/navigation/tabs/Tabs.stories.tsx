import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const meta = {
  args: { defaultValue: "account" },
  component: Tabs,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Tabs",
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function SettingsTabs({
  defaultValue = "account",
  label = "Settings sections",
  orientation = "horizontal",
  variant = "default",
}: {
  defaultValue?: string;
  label?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
}) {
  return (
    <Tabs
      className="max-w-[20.75rem] data-[orientation=horizontal]:min-h-[6.625rem] data-[orientation=vertical]:min-h-[6.75rem]"
      defaultValue={defaultValue}
      orientation={orientation}
    >
      <TabsList
        aria-label={label}
        className={
          orientation === "vertical"
            ? undefined
            : variant === "line"
              ? "w-[14.6875rem] [&>button]:flex-1"
              : "w-[14.1875rem] [&>button]:flex-1"
        }
        variant={variant}
      >
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <h3 className="text-body font-semibold leading-[1.3125rem]">Account settings</h3>
        <p className="mt-xs text-[calc(0.8125rem*var(--text-scale))] leading-[1.1875rem] text-muted-foreground">
          Update your profile and preferences.
        </p>
      </TabsContent>
      <TabsContent value="security">
        <h3 className="text-body font-semibold leading-[1.3125rem]">Security settings</h3>
        <p className="mt-xs text-[calc(0.8125rem*var(--text-scale))] leading-[1.1875rem] text-muted-foreground">
          Manage your password and sign-in.
        </p>
      </TabsContent>
    </Tabs>
  );
}

export const Default: Story = { render: () => <SettingsTabs /> };

export const SecondTabSelected: Story = { render: () => <SettingsTabs defaultValue="security" /> };

export const LineVariant: Story = {
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("tab", { name: "Account" });
    const second = canvas.getByRole("tab", { name: "Security" });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute("aria-selected", "true");
    const indicator = getComputedStyle(second, "::after");
    const reduced = indicator.getPropertyValue("--motion-scale").trim() === "0";
    const duration = Number.parseFloat(indicator.getPropertyValue("--transition-fast"));
    await expect(indicator.transitionDuration).toBe(reduced ? "0s" : `${duration / 1000}s`);
    await userEvent.keyboard("{ArrowRight}");
    await expect(first).toHaveFocus();
  },
  render: () => <SettingsTabs variant="line" />,
};

export const Vertical: Story = { render: () => <SettingsTabs orientation="vertical" /> };

export const VerticalLine: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Account" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Security" })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Security" })).toBeVisible();
    await userEvent.keyboard("{Home}");
  },
  render: () => <SettingsTabs orientation="vertical" variant="line" />,
};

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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <SettingsTabs key="default" label="Default settings" />],
        ["Line", <SettingsTabs key="line" label="Settings with line tabs" variant="line" />],
        [
          "Vertical",
          <SettingsTabs key="vertical" label="Vertical settings" orientation="vertical" />,
        ],
        [
          "Line, vertical",
          <SettingsTabs
            key="line-vertical"
            label="Vertical settings with line tabs"
            orientation="vertical"
            variant="line"
          />,
        ],
        [
          "Second tab selected",
          <SettingsTabs
            defaultValue="security"
            key="second-tab-selected"
            label="Security settings"
          />,
        ],
        [
          "Line, security",
          <SettingsTabs defaultValue="security" key="line-security" variant="line" />,
        ],
        [
          "Vertical, security",
          <SettingsTabs defaultValue="security" key="vertical-security" orientation="vertical" />,
        ],
        [
          "Vertical line, security",
          <SettingsTabs
            defaultValue="security"
            key="vertical-line-security"
            orientation="vertical"
            variant="line"
          />,
        ],
      ]}
    />
  ),
};
