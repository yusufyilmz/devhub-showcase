import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ThemeScope } from "../../theme/theme-scope";
import { EffectMaterial } from "../effect-material";
import { EffectBorder } from "./EffectBorder";
import { effectBorders } from "./styles";

const meta = {
  args: { effect: "gradient" },
  component: EffectBorder,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Effects/Effect Border",
} satisfies Meta<typeof EffectBorder>;

export default meta;
type Story = StoryObj<typeof meta>;

function BorderCard({ effect }: { effect: (typeof effectBorders)[number] }) {
  return (
    <div className="relative isolate grid min-h-32 content-end gap-xs rounded-xl bg-card p-lg ring-1 ring-border">
      <p className="text-sm font-semibold capitalize">{effect}</p>
      <p className="text-xs text-muted-foreground">Hover to replay the shine.</p>
      <EffectBorder effect={effect} />
    </div>
  );
}

export const Default: Story = {
  render: (args) => (
    <div className="relative isolate max-w-sm rounded-xl bg-card p-lg ring-1 ring-border">
      <p className="font-semibold">Border overlay</p>
      <p className="text-sm text-muted-foreground">Covers the card and lets clicks through.</p>
      <EffectBorder {...args} />
    </div>
  ),
};

export const Beam: Story = { args: { effect: "beam" }, render: Default.render };
export const Shine: Story = { args: { effect: "shine" }, render: Default.render };

/** Every Figma border effect, in light and dark. */
export const AllEffects: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll('[data-slot="effect-border"]');
    await expect(layers).toHaveLength((effectBorders.length - 1) * 2);
  },
  render: () => (
    <div className="grid gap-xl">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScope key={mode} mode={mode}>
          <section aria-label={mode} className="grid gap-md bg-background p-md text-foreground">
            <p className="text-sm capitalize text-muted-foreground">{mode}</p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-lg">
              {effectBorders.map((effect) => (
                <BorderCard effect={effect} key={effect} />
              ))}
            </div>
          </section>
        </ThemeScope>
      ))}
    </div>
  ),
};

/** Material and border together, in the contract's order: material behind, border on top. */
export const WithMaterial: Story = {
  render: () => (
    <div className="relative isolate max-w-sm rounded-xl p-lg">
      <EffectMaterial material="iridescent" />
      <p className="font-semibold">Iridescent with beam</p>
      <p className="text-sm text-muted-foreground">Background → material → border → content.</p>
      <EffectBorder effect="beam" />
    </div>
  ),
};
