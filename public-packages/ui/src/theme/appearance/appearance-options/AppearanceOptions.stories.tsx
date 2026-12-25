import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { EditorPreview, EffectsPreview, ScopedAppearance } from "../../__mocks__/AppearanceDemos";
import { AppearanceOptions } from "./AppearanceOptions";
import { ControlledAppearanceOptions } from "./ControlledAppearanceOptions";

const meta = {
  component: AppearanceOptions,
  id: "ui-editors-appearance-appearance-options",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1535-6421",
    },
  },
  tags: ["autodocs"],
  title: "UI/Theme/Appearance/Appearance Options",
} satisfies Meta<typeof AppearanceOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => <EditorPreview navigation="sidebar" />,
};

export const Tabs: Story = {
  render: () => <EditorPreview navigation="tabs" />,
};

/** The Two Steps orbit, with one step per appearance category. */
export const Orbit: Story = {
  render: () => <EditorPreview navigation="orbit" />,
};

/** The Thai faces and a scale step change the sample text they are chosen for. */
export const FontAndScale: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Font" }));
    const heading = canvas.getByRole("heading", { name: "Atlas Studio" });
    await userEvent.click(canvas.getByRole("button", { name: "Font: Noto Sans Thai" }));
    await expect(getComputedStyle(heading).fontFamily).toContain("Noto Sans Thai");
    await userEvent.click(canvas.getByRole("button", { name: "Font: Sarabun" }));
    await expect(getComputedStyle(heading).fontFamily).toContain("Sarabun");
    await document.fonts.load('400 16px "Sarabun"', "สวัสดี");
    await expect(document.fonts.check('400 16px "Sarabun"', "สวัสดี")).toBe(true);

    const size = Number.parseFloat(getComputedStyle(heading).fontSize);
    await userEvent.click(canvas.getByRole("button", { name: "Size" }));
    await userEvent.click(canvas.getByRole("button", { name: "Scale: 120" }));
    await expect(Number.parseFloat(getComputedStyle(heading).fontSize)).toBeCloseTo(size * 1.2, 1);
  },
  render: () => <EditorPreview navigation="tabs" />,
};

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const themes = canvas.getByRole("group", { name: "Interface theme" });
    await expect(themes.querySelector('[data-value="studio"]')).toBeInTheDocument();
    await expect(themes.querySelector('[data-value="platform"]')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Color" }));
    const icons = canvas.getByRole("group", { name: "Icon color" });
    await expect(icons.querySelector('[data-icon-color="primary"] svg')).toBeInTheDocument();
    const palette = canvas.getByRole("group", { name: "Brand palette" });
    for (const name of ["white", "cyan", "burgundy", "graphite", "copper", "aurora"]) {
      const choice = palette.querySelector(`[data-brand="${name}"]`);
      await expect(choice).toHaveAttribute("data-brand", name);
      await expect(choice).toHaveAttribute("data-preview-palette", name);
    }
    await userEvent.click(canvas.getByRole("button", { name: "Theme" }));
  },
};

export const Effects: Story = {
  play: async ({ canvas, userEvent }) => {
    const preview = canvas.getByRole("region", { name: "Effect preview" });
    await userEvent.click(canvas.getByRole("button", { name: "Glow" }));
    const blur = canvas.getByRole("button", { name: "Glow blur: 38px" });
    await userEvent.click(blur);
    await expect(blur).toHaveAttribute("aria-pressed", "true");
    await expect(preview).toHaveAttribute("data-effect-glow-blur", "38px");
    await expect(getComputedStyle(preview).boxShadow).toContain("38px");
    await userEvent.click(canvas.getByRole("button", { name: "Glow blur: Default" }));
    await expect(preview).not.toHaveAttribute("data-effect-glow-blur");
    await expect(getComputedStyle(preview).boxShadow).toContain("8px");

    await userEvent.click(canvas.getByRole("button", { name: "Pattern" }));
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: 24px" }));
    const grid = canvas.getByRole("img", { name: "Grid pattern preview" });
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe("24px 24px");
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: Default" }));
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe("32px 32px");
  },
  render: () => <EffectsPreview />,
};

export const ScopedEditor: Story = {
  render: () => <ScopedAppearance />,
};

export const BuilderCategories: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Layout" }));
    const split = canvas.getByRole("radio", { name: "Split" });
    await userEvent.click(split);
    await expect(split).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Spacing" }));
    await expect(canvas.getByRole("button", { name: "Spacing: Compact" })).toBeVisible();
  },
  render: () => <ScopedAppearance tabs />,
};

export const InheritedEffects: Story = {
  play: async ({ canvas, userEvent }) => {
    const glow = canvas.getByRole("button", { name: /^Glow/ });
    await expect(glow).not.toHaveTextContent("selected");
    await userEvent.click(glow);
    await expect(canvas.getByRole("button", { name: "Glow blur: 8px" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
  render: () => (
    <ControlledAppearanceOptions
      inheritedValues={{ "effect-glow-blur": "8px" }}
      onModeChange={() => {}}
      onValueChange={() => {}}
      section="Effects"
      values={{}}
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        BuilderCategories,
        default: meta,
        FontAndScale,
        InheritedEffects,
        Orbit,
        Playground,
        ScopedEditor,
        Tabs,
      }}
    />
  ),
};
