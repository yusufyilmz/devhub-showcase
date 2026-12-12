import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Background } from "../../layout/background";
import { ThemeScope } from "../../theme/theme-scope";
import { EffectMaterial } from "./EffectMaterial";
import { effectMaterials } from "./styles";

const meta = {
  args: { material: "glass" },
  component: EffectMaterial,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Effects/Effect Material",
} satisfies Meta<typeof EffectMaterial>;

export default meta;
type Story = StoryObj<typeof meta>;

function MaterialCard({ material }: { material: (typeof effectMaterials)[number] }) {
  return (
    <div className="relative isolate grid min-h-32 content-end gap-xs rounded-xl p-lg">
      <EffectMaterial material={material} />
      <p className="text-sm font-semibold capitalize">{material}</p>
      <p className="text-xs text-muted-foreground">Readable content on its own layer.</p>
    </div>
  );
}

function MaterialGrid() {
  return (
    <Background className="p-xl" effect="aurora" radius="xl">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-lg">
        {effectMaterials.map((material) => (
          <MaterialCard key={material} material={material} />
        ))}
      </div>
    </Background>
  );
}

export const Default: Story = {
  render: (args) => (
    <Background className="p-xl" effect="aurora" radius="xl">
      <div className="relative isolate max-w-sm rounded-xl p-lg">
        <EffectMaterial {...args} />
        <p className="font-semibold">Material layer</p>
        <p className="text-sm text-muted-foreground">Sits behind the text, above the background.</p>
      </div>
    </Background>
  ),
};

/** Every Figma material, in light and dark. */
export const AllMaterials: Story = {
  play: async ({ canvasElement }) => {
    const layers = canvasElement.querySelectorAll('[data-slot="effect-material"]');
    await expect(layers).toHaveLength((effectMaterials.length - 1) * 2);
  },
  render: () => (
    <div className="grid gap-xl">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScope key={mode} mode={mode}>
          <section aria-label={mode} className="grid gap-md bg-background p-md text-foreground">
            <p className="text-sm capitalize text-muted-foreground">{mode}</p>
            <MaterialGrid />
          </section>
        </ThemeScope>
      ))}
    </div>
  ),
};
