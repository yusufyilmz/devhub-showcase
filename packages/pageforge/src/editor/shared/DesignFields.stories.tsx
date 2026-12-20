import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import type { PageForgeSectionTheme } from "@internal/types/page";

import { StylePicker, ThemeParents } from "./DesignFields";

const meta = {
  args: {
    category: "Font",
    parents: { column: { font: "mono" }, row: { font: "sans" } },
    scope: "placement",
    theme: { brand: "burgundy", font: "serif" },
    write: fn(),
  },
  component: StylePicker,
  title: "PageForge/Shared/Design fields",
} satisfies Meta<typeof StylePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PlacementOverride: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const reset = canvas.getByRole("button", { name: "Reset Font to inherited value" });
    await expect(canvas.getByText("Serif · Placement")).toBeVisible();
    await userEvent.click(reset);
    await expect(canvas.getByText("Mono · Column")).toBeVisible();
    await expect(reset).toBeDisabled();
    await expect(args.write).toHaveBeenCalledWith({ brand: "burgundy" });
  },
  render: function Placement(args) {
    const [theme, write] = useState<PageForgeSectionTheme>(args.theme ?? {});
    return (
      <ThemeParents.Provider
        value={{
          page: { document: { groups: [], schemaVersion: 2, title: "Luna" }, sections: [] },
          site: { theme: "canopy" },
        }}
      >
        <div className="max-w-sm">
          <StylePicker
            {...args}
            theme={theme}
            write={(value) => {
              write(value);
              args.write(value);
            }}
          />
        </div>
      </ThemeParents.Provider>
    );
  },
};
