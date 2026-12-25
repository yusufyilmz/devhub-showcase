import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { Button } from "../../../actions/button";
import { ThemeScopeProvider } from "../../providers/theme-scope";
import { type AppearanceValues, appearanceOptions, updateAppearance } from "../../variables";
import {
  AppearanceDialog,
  type AppearanceDialogProps,
} from "../appearance-dialog/AppearanceDialog";
import {
  ControlledAppearanceOptions,
  type ControlledAppearanceOptionsProps,
} from "../appearance-options/ControlledAppearanceOptions";

const meta = {
  args: {
    children: null,
    description: "Choose your colors, typography, and spacing.",
    title: "Make yourself at home",
    trigger: <Button>Open appearance</Button>,
  },
  component: AppearanceDialog,
  id: "ui-editors-appearance-appearance-dialog",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1535-7142",
    },
  },
  title: "UI/Theme/Appearance/Appearance Dialog",
} satisfies Meta<typeof AppearanceDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Example({
  viewport,
  mode,
}: {
  viewport: AppearanceDialogProps["viewport"];
  mode: "light" | "dark";
}) {
  const [values, setValues] = useState<AppearanceValues>({});
  const [open, setOpen] = useState(viewport === "wide");
  const [localMode, setMode] = useState<ControlledAppearanceOptionsProps["mode"]>(mode);
  return (
    <ThemeScopeProvider
      appearance={values}
      brand={appearanceOptions.brand.find((choice) => choice === values.brand)}
      className="rounded-lg bg-background p-md text-foreground"
      mode={localMode === "system" ? undefined : localMode}
      theme={appearanceOptions.theme.find((choice) => choice === values.theme) ?? "platform"}
    >
      <AppearanceDialog
        description="Choose your colors, typography, and spacing."
        onOpenChange={setOpen}
        onReset={() => {
          setValues({});
          setMode(mode);
        }}
        open={open}
        title="Make yourself at home"
        trigger={<Button>Open appearance</Button>}
        viewport={viewport}
      >
        <ControlledAppearanceOptions
          mode={localMode}
          onModeChange={setMode}
          onValueChange={(key, value) =>
            setValues((current) => updateAppearance(current, key, value))
          }
          values={values}
        />
      </AppearanceDialog>
    </ThemeScopeProvider>
  );
}

export const WideLight: Story = { render: () => <Example mode="light" viewport="wide" /> };
export const WideDark: Story = { render: () => <Example mode="dark" viewport="wide" /> };

export const CompactDark: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open appearance" });
    await userEvent.click(trigger);
    await expect(
      await screen.findByRole("dialog", { name: "Make yourself at home" }),
    ).toHaveAttribute("data-mode", "dark");
    const search = screen.getByRole("searchbox", { name: "Search appearance" });
    const reset = screen.getByRole("button", { name: "Reset appearance" });
    await expect(search.closest(".appearance-tools")).toContainElement(reset);
    const font = screen.getByRole("button", { name: "Font" });
    await userEvent.click(font);
    await expect(font).toHaveAttribute("aria-current", "step");
    const option = screen.getByRole("button", { name: "Font: Monospace" });
    await userEvent.click(option);
    await expect(option).toHaveAttribute("aria-pressed", "true");
    const dialog = screen.getByRole("dialog");
    await expect(dialog).toHaveStyle({ scrollbarWidth: "thin" });
    await userEvent.click(screen.getByRole("button", { name: "Effects" }));
    await userEvent.click(screen.getByRole("button", { name: "Effect intensity: Expressive" }));
    await expect(dialog).toHaveAttribute("data-effect-intensity", "expressive");
    await userEvent.click(screen.getByRole("button", { name: "Materials" }));
    await userEvent.click(screen.getByRole("button", { name: "Glass blur: 4px" }));
    await expect(dialog).toHaveAttribute("data-effect-glass-blur", "4px");
    await userEvent.click(reset);
    await expect(dialog).not.toHaveAttribute("data-effect-glass-blur");
    await expect(dialog).toHaveAttribute("data-effect-intensity", "balanced");
    await userEvent.click(screen.getByRole("button", { name: "Font" }));
    await expect(screen.getByRole("button", { name: "Font: Monospace" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => <Example mode="dark" viewport="compact" />,
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ CompactDark, default: meta, WideDark, WideLight }} />,
};
