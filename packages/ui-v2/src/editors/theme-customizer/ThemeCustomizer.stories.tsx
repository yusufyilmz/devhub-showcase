import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import type { ControlledAppearanceOptionsProps } from "../../effects/appearance-options";
import { ThemeScope } from "../../theme/theme-scope";
import { ThemeCustomizer } from "./ThemeCustomizer";

const meta = {
  args: {
    onModeChange: () => undefined,
    onValueChange: () => undefined,
    title: "Section appearance",
    values: {},
  },
  component: ThemeCustomizer,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-11567",
    },
  },
  title: "UI V2/Editors/Theme Customizer",
} satisfies Meta<typeof ThemeCustomizer>;
export default meta;
type Story = StoryObj<typeof meta>;

function ScopedAppearance({
  scope,
  startingMode,
  viewport = "wide",
}: {
  scope: string;
  startingMode: "light" | "dark";
  viewport?: "wide" | "compact";
}) {
  const [values, setValues] = useState<ControlledAppearanceOptionsProps["values"]>({});
  const [mode, setMode] = useState<ControlledAppearanceOptionsProps["mode"]>(startingMode);
  return (
    <ThemeScope
      aria-label={scope}
      brand="platform"
      className="min-w-0 bg-background text-foreground"
      mode={startingMode}
      role="region"
    >
      <ThemeCustomizer
        includeOtherPreferences={false}
        mode={mode}
        onModeChange={setMode}
        onReset={() => {
          setMode(undefined);
          setValues({});
        }}
        onValueChange={(key, value) => setValues((previous) => ({ ...previous, [key]: value }))}
        preview={
          <ThemeScope
            appearance={{ font: values.font }}
            aria-label={`${scope} preview`}
            className="rounded-lg border bg-background p-md text-foreground"
            mode={mode === "system" ? undefined : mode}
            role="region"
          >
            <p>{scope} preview</p>
          </ThemeScope>
        }
        title={scope}
        values={values}
        viewport={viewport}
      />
    </ThemeScope>
  );
}

export const IndependentScopes: Story = {
  play: async ({ canvas, userEvent }) => {
    const sectionRegion = canvas.getByRole("region", { name: /^Section appearance$/ });
    const section = within(sectionRegion);
    const page = within(canvas.getByRole("region", { name: "Page appearance" }));
    const font = section.getByRole("button", { name: "Font: Monospace" });
    const preview = section.getByRole("region", { name: "Section appearance preview" });
    const pagePreview = page.getByRole("region", { name: "Page appearance preview" });
    const root = sectionRegion.ownerDocument.documentElement;
    const rootFont = root.getAttribute("data-font");
    await userEvent.click(font);
    await expect(font).toHaveAttribute("aria-pressed", "true");
    await expect(preview).toHaveAttribute("data-font", "mono");
    await expect(pagePreview).not.toHaveAttribute("data-font", "mono");
    await expect(root.getAttribute("data-font")).toBe(rootFont);
    await expect(page.getByRole("button", { name: "Font: Monospace" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await userEvent.click(section.getByRole("button", { name: "Reset appearance" }));
    await expect(font).toHaveAttribute("aria-pressed", "false");
  },
  render: () => (
    <div className="grid gap-md md:grid-cols-2">
      <ScopedAppearance scope="Section appearance" startingMode="dark" />
      <ScopedAppearance scope="Page appearance" startingMode="light" />
    </div>
  ),
};
export const Compact: Story = {
  render: () => (
    <div className="max-w-[343px]">
      <ScopedAppearance scope="Section appearance" startingMode="dark" viewport="compact" />
    </div>
  ),
};
