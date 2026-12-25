import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, mocked } from "storybook/test";

import type { FitnessPushDevice } from "../../lib/fitness/push";
import { FitnessPushSettings } from "./FitnessPush";

const device = {
  check: fn<FitnessPushDevice["check"]>(async () => "off"),
  disable: fn<FitnessPushDevice["disable"]>(async () => "off"),
  enable: fn<FitnessPushDevice["enable"]>(async () => "on"),
  test: fn<FitnessPushDevice["test"]>(async () => "on"),
};
const meta = {
  args: { device },
  component: FitnessPushSettings,
  title: "App/Fitness/Fitness Push",
} satisfies Meta<typeof FitnessPushSettings>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Consent: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const enable = await canvas.findByRole("button", { name: "Enable on this device" });
    await expect(args.device.enable).not.toHaveBeenCalled();
    await userEvent.click(enable);
    await userEvent.click(await canvas.findByRole("button", { name: "Send test" }));
    await expect(await canvas.findByText(/Test sent/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Disable on this device" }));
    await expect(
      await canvas.findByRole("button", { name: "Enable on this device" }),
    ).toBeEnabled();
    await expect(args.device.disable).toHaveBeenCalledOnce();
  },
};

export const DeliveryFailure: Story = {
  args: { device: { ...device, check: async () => "on" } },
  globals: { mode: "dark", viewport: { isRotated: false, value: "phone" } },
  play: async ({ args, canvas, userEvent }) => {
    mocked(args.device.test).mockRejectedValueOnce(new Error("Fixture delivery failure"));
    await userEvent.click(await canvas.findByRole("button", { name: "Send test" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(/try again in a minute/);
    await expect(canvas.getByRole("button", { name: "Disable on this device" })).toBeEnabled();
  },
};

export const SetupRequired: Story = {
  args: { device: { ...device, check: async () => "unconfigured" } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText(/Push notifications aren’t set up/)).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
