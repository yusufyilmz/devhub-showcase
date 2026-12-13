import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { themeOptions } from "@shared/config/theme";
import { useThemeStore } from "@shared/runtime/user";
import { type PortfolioTheme, portfolioAccents } from "@shared/types";

import { Button } from "../actions/button";
import { Dialog, DialogTrigger } from "../overlays/dialog";
import { PortfolioPreview } from "../sections/home-section/portfolio-preview";
import { HomeThemeSection } from "../sections/home-section/theme-section";
import { AppearanceOptions } from "../theme/appearance-options/AppearanceOptions";
import { ThemePicker } from "../theme/studio/theme-picker";
import { PortfolioAppearanceDialogContent } from "../theme/theme-toggle/PortfolioAppearanceDialogContent";
import { ComponentCustomizer } from "./component-customizer/ComponentCustomizer";
import { DraftPagePicker } from "./draft-page-picker/DraftPagePicker";
import { type Look, LookPicker } from "./look-picker/LookPicker";
import { PalettePicker } from "./theme-customizer/PalettePicker";
import { ThemeCustomizer } from "./theme-customizer/ThemeCustomizer";

const meta = { title: "UI Old/Customizers/Customizer Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const pages = [
  {
    detail: "Homepage · always included",
    id: "home",
    included: true,
    name: "Home",
    required: true,
  },
  { detail: "Dishes and prices", id: "menu", included: true, name: "Menu" },
  { detail: "Enquiry page", id: "dining", included: false, name: "Private dining" },
];

function DemoPages({ all = false }: { all?: boolean }) {
  const [values, setValues] = useState(() =>
    pages.map((page) => ({ ...page, included: all || page.included })),
  );
  return (
    <DraftPagePicker
      onIncludedChange={(id, included) =>
        setValues((current) =>
          current.map((page) => (page.id === id ? { ...page, included } : page)),
        )
      }
      pages={values}
    />
  );
}
export const AllPages: Story = { render: () => <DemoPages all /> };
export const MixedPages: Story = {
  play: async ({ canvas, userEvent }) => {
    const home = canvas.getByRole("switch", { name: "Include Home" });
    await expect(home).toBeDisabled();
    await expect(home).toHaveAttribute("aria-checked", "true");
    const dining = canvas.getByRole("switch", { name: "Include Private dining" });
    await expect(dining).toHaveAttribute("aria-checked", "false");
    await userEvent.click(dining);
    await expect(dining).toHaveAttribute("aria-checked", "true");
  },
  render: () => <DemoPages />,
};

function DemoThemePicker() {
  const [theme, setTheme] = useState<PortfolioTheme>("studio");
  return (
    <div className="w-[318px] max-w-full">
      <ThemePicker
        accent="cyan"
        description="Choose a style for your published site."
        heading="Site theme"
        mode="light"
        onChange={setTheme}
        value={theme}
      />
    </div>
  );
}
export const ThemeOptions: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("radio")).toHaveLength(8);
    const studio = canvas.getByRole("radio", { name: /Studio/ });
    await expect(studio).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: /^Paper/ }));
    await waitFor(() => expect(studio).not.toBeChecked());
  },
  render: () => <DemoThemePicker />,
};

const presets = [
  { label: "Brand", options: themeOptions.brand },
  { label: "Companion", options: themeOptions.companion },
  { label: "Accent", options: themeOptions.accent },
  { label: "Portfolio demo", options: ["cyan", "yellow", "emerald", "magenta", "red", "indigo"] },
];

function DemoPalette({ label, options }: { label: string; options: readonly string[] }) {
  const [value, setValue] = useState(options[0] ?? "");
  return (
    <PalettePicker
      className="w-[414px] max-w-full"
      label={label}
      onChange={setValue}
      options={options.map((color) => ({
        color: `var(--clr-${color}-600, var(--primary))`,
        label: color,
        value: color,
      }))}
      value={value}
      variant="chip"
    />
  );
}
export const PaletteLists: Story = {
  render: () => (
    <div className="grid gap-md">
      {presets.map((preset) => (
        <DemoPalette {...preset} key={preset.label} />
      ))}
    </div>
  ),
};

const looks = ["warm", "fresh", "calm", "violet", "mono"] as const satisfies readonly Look[];
function DemoLook({ initial }: { initial: Look }) {
  const [look, setLook] = useState(initial);
  return (
    <LookPicker
      className="w-[400px] max-w-full"
      label={`Look ${initial}`}
      onChange={setLook}
      value={look}
    />
  );
}
export const LookStates: Story = {
  play: async ({ canvas, userEvent }) => {
    const group = within(canvas.getByRole("group", { name: "Look warm" }));
    await expect(group.getByRole("radio", { name: "Warm" })).toBeChecked();
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(group.getByRole("radio", { name: "Fresh" })).toBeChecked();
  },
  render: () => (
    <div className="grid gap-md">
      {looks.map((initial) => (
        <DemoLook initial={initial} key={initial} />
      ))}
    </div>
  ),
};

export const AppearanceGroups: Story = {
  render: () => (
    <div className="grid gap-md">
      <div className="h-[480px] w-[696px] max-w-full">
        <AppearanceOptions />
      </div>
      <div className="h-[382px] w-[318px] max-w-full">
        <AppearanceOptions />
      </div>
    </div>
  ),
};
export const AppearanceDialog: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Theme settings" });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const dialog = within(body.getByRole("dialog", { name: "Make yourself at home" }));
    await expect(dialog.getByRole("button", { name: "Reset appearance" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Theme settings</Button>
      </DialogTrigger>
      <PortfolioAppearanceDialogContent />
    </Dialog>
  ),
};

export const ThemeInspector: Story = {
  beforeEach: () => {
    const { activeMode, themePreferences } = useThemeStore.getState();
    return () => useThemeStore.setState({ activeMode, themePreferences });
  },
  render: () => (
    <div className="grid gap-md">
      <ThemeCustomizer className="w-[980px] max-w-full" presentation="visual" />
      <ThemeCustomizer className="w-[320px] max-w-full" presentation="visual" />
    </div>
  ),
};

export const VisualChangeCallbacks: Story = {
  beforeEach: ThemeInspector.beforeEach,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Mode: dark" }));
    await userEvent.click(canvas.getByRole("button", { name: "Palette: copper" }));
    await expect(visualModeChange).toHaveBeenCalledTimes(1);
    await expect(visualModeChange).toHaveBeenCalledWith("dark");
    await expect(visualBrandChange).toHaveBeenCalledTimes(1);
    await expect(visualBrandChange).toHaveBeenCalledWith("copper");
  },
  render: () => (
    <ThemeCustomizer
      onBrandChange={visualBrandChange}
      onThemeChange={visualModeChange}
      presentation="visual"
      showCode={false}
      showPreview={false}
    />
  ),
};

const visualModeChange = fn();
const visualBrandChange = fn();

function PreviewAction({ look, disabled }: { look?: Look; disabled?: boolean }) {
  const style = look === "calm" ? { color: `rgb(${portfolioAccents.cyan.light})` } : undefined;
  return (
    <Button disabled={disabled} style={style} variant="outline">
      Preview action
    </Button>
  );
}
export const ComponentInspector: Story = {
  render: () => (
    <div className="grid gap-md">
      <ComponentCustomizer
        className="w-[980px] max-w-full"
        componentName="Button"
        onPropsChange={fn()}
        propsConfig={{ disabled: false, look: "warm" }}
      >
        <PreviewAction />
      </ComponentCustomizer>
      <ComponentCustomizer
        className="w-[320px] max-w-full"
        componentName="Button"
        showProps={false}
        showTheme={false}
      >
        <PreviewAction />
      </ComponentCustomizer>
    </div>
  ),
};

export const PortfolioAndCv: Story = {
  render: () => (
    <div className="grid gap-md">
      {(["Portfolio", "CV"] as const).flatMap((view) =>
        [640, 325].map((width) => (
          <div className="max-w-full" key={`${view}-${width}`} style={{ width }}>
            <PortfolioPreview
              anchorId={`preview-${view}-${width}`}
              controls={false}
              defaultView={view}
              name="Alex Rivera"
            />
          </div>
        )),
      )}
    </div>
  ),
};

export const HomepageLab: Story = {
  render: () => (
    <div className="w-[1200px] max-w-full">
      <HomeThemeSection />
    </div>
  ),
};

export const CompactLab: Story = {
  render: () => (
    <div className="w-[375px] max-w-full">
      <HomeThemeSection />
    </div>
  ),
};
