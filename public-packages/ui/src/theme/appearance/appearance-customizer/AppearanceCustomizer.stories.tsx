import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { Mail } from "../../../icons";
import { ThemeScopeProvider } from "../../providers/theme-scope";
import { type AppearanceValues, appearanceOptions, updateAppearance } from "../../variables";
import type { ControlledAppearanceOptionsProps } from "../appearance-options/ControlledAppearanceOptions";
import { AppearanceCustomizer } from "./AppearanceCustomizer";

const meta = {
  args: {
    onModeChange: () => undefined,
    onValueChange: () => undefined,
    title: "Section appearance",
    values: {},
  },
  component: AppearanceCustomizer,
  id: "ui-theme-theme-customizer",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-11567",
    },
  },
  title: "UI/Theme/Appearance/Appearance Customizer",
} satisfies Meta<typeof AppearanceCustomizer>;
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
  const [values, setValues] = useState<AppearanceValues>({});
  const [mode, setMode] = useState<ControlledAppearanceOptionsProps["mode"]>(startingMode);
  return (
    <ThemeScopeProvider
      aria-label={scope}
      className="min-w-0 bg-background text-foreground"
      mode={startingMode}
      role="region"
      theme="platform"
    >
      <AppearanceCustomizer
        mode={mode}
        onModeChange={setMode}
        onReset={() => {
          setMode(undefined);
          setValues({});
        }}
        onValueChange={(key, value) =>
          setValues((previous) => updateAppearance(previous, key, value))
        }
        preview={
          <ThemeScopeProvider
            appearance={values}
            aria-label={`${scope} preview`}
            brand={appearanceOptions.brand.find((choice) => choice === values.brand)}
            className="rounded-lg border bg-background p-md text-foreground"
            mode={mode === "system" ? undefined : mode}
            role="region"
            theme={appearanceOptions.theme.find((choice) => choice === values.theme)}
          >
            <p className="flex items-center gap-sm">
              <Mail />
              {scope} preview
            </p>
          </ThemeScopeProvider>
        }
        title={scope}
        values={values}
        viewport={viewport}
      />
    </ThemeScopeProvider>
  );
}

export const IndependentScopes: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const panel = canvasElement.querySelector('[data-slot="theme-customizer"]');
    await expect(panel).toHaveClass("shadow-sm");
    const category = panel?.querySelector(".appearance-section");
    if (!category) throw new Error("Missing appearance category");
    await expect(getComputedStyle(category).boxShadow).toContain("0.5px 1px");
    const sectionRegion = canvas.getByRole("region", { name: /^Section appearance$/ });
    const section = within(sectionRegion);
    const page = within(canvas.getByRole("region", { name: "Page appearance" }));
    const preview = section.getByRole("region", { name: "Section appearance preview" });
    const pagePreview = page.getByRole("region", { name: "Page appearance preview" });
    const root = sectionRegion.ownerDocument.documentElement;
    const rootFont = root.getAttribute("data-font");
    await userEvent.click(section.getByRole("button", { name: "Interface theme: Studio" }));
    await expect(preview).toHaveAttribute("data-theme", "studio");
    await expect(preview).toHaveAttribute("data-mode", "dark");
    await expect(pagePreview).toHaveAttribute("data-theme", "platform");
    await userEvent.click(section.getByRole("button", { name: "Color" }));
    await userEvent.click(section.getByRole("button", { name: "Icon color: Primary" }));
    await expect(preview).toHaveAttribute("data-icon-color", "primary");
    await expect(pagePreview).toHaveAttribute("data-icon-color", "inherit");
    await userEvent.click(section.getByRole("button", { name: "Font" }));
    await userEvent.click(page.getByRole("button", { name: "Font" }));
    const font = section.getByRole("button", { name: "Font: Monospace" });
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
    await expect(preview).toHaveAttribute("data-theme", "platform");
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

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Compact, default: meta, IndependentScopes }} />,
};
