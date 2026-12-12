import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ThemeModeSwitch } from "./ThemeModeSwitch";

const meta = {
  component: ThemeModeSwitch,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Theme Mode Switch",
} satisfies Meta<typeof ThemeModeSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const System: Story = {
  args: { defaultValue: "system", onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const system = canvas.getByRole("button", { name: "System" });
    const dark = canvas.getByRole("button", { name: "Dark" });
    await expect(getComputedStyle(system).width).toBe("36px");
    await expect(getComputedStyle(system, "::after").width).toBe("14px");
    await userEvent.tab();
    await expect(system).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(dark).toHaveFocus();
    await expect(system).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{Enter}");
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(args.onValueChange).toHaveBeenCalledWith("dark");
  },
};

export const Dark: Story = { args: { defaultValue: "dark" } };

export const Light: Story = { args: { defaultValue: "light" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["System", <ThemeModeSwitch defaultValue="system" key="system" />],
        ["Dark", <ThemeModeSwitch defaultValue="dark" key="dark" />],
        ["Light", <ThemeModeSwitch defaultValue="light" key="light" />],
      ]}
    />
  ),
};
