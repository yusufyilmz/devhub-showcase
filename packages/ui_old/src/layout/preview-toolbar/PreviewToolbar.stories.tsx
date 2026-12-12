import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { type PreviewAppearance, type PreviewDevice, PreviewToolbar } from "./PreviewToolbar";

const meta = {
  args: { appearance: "light", device: "desktop" },
  component: PreviewExample,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24356",
    },
  },
  tags: ["autodocs"],
  title: "UI Old/Layout/Preview Toolbar",
} satisfies Meta<typeof PreviewExample>;
export default meta;
type Story = StoryObj<typeof meta>;

function PreviewExample({
  appearance,
  device,
}: {
  appearance: PreviewAppearance;
  device: PreviewDevice;
}) {
  const [selectedDevice, selectDevice] = useState(device);
  const [websiteMode, selectMode] = useState(appearance);
  return (
    <div className={selectedDevice === "desktop" ? "w-[416px] max-w-full" : "w-[343px] max-w-full"}>
      <PreviewToolbar
        appearance={websiteMode}
        device={selectedDevice}
        onAppearanceChange={selectMode}
        onDeviceChange={selectDevice}
      />
      <p
        className={
          websiteMode === "dark" ? "bg-zinc-900 p-md text-white" : "bg-white p-md text-zinc-900"
        }
        data-website-mode={websiteMode}
      >
        {selectedDevice === "desktop" ? "Desktop" : "Phone"} website preview
      </p>
    </div>
  );
}

export const ApprovedStates: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["desktop", "phone"] as const).flatMap((device) =>
        (["light", "dark"] as const).map((appearance) => (
          <PreviewExample appearance={appearance} device={device} key={`${device}-${appearance}`} />
        )),
      )}
    </div>
  ),
};
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Desktop" })).toHaveFocus();
    await userEvent.keyboard("{Tab}{Enter}{Tab}{Tab}{Enter}");
    await expect(canvas.getByRole("button", { name: "Phone" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Dark" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByText("Phone website preview")).toHaveAttribute(
      "data-website-mode",
      "dark",
    );
  },
  render: ({ appearance, device }) => <PreviewExample appearance={appearance} device={device} />,
};
