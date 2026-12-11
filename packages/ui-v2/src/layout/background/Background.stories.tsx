import type { Meta, StoryObj } from "@storybook/react-vite";

import { Background } from "./Background";
import {
  backgroundAnimations,
  backgroundBlurs,
  backgroundEffects,
  backgroundGradients,
  backgroundImages,
  backgroundOverlays,
  backgroundPatterns,
  backgroundSurfaces,
} from "./styles";

const frame = "h-72 w-full max-w-xl";
const label = "relative p-6 text-sm font-medium";

const meta = {
  args: { children: <p className={label}>Foreground content</p>, className: frame },
  argTypes: {
    animation: { control: "select", options: [undefined, ...backgroundAnimations] },
    blur: { control: "select", options: [undefined, ...backgroundBlurs] },
    dots: { control: "select", options: [undefined, "fine", "wide"] },
    effect: { control: "select", options: [undefined, ...backgroundEffects] },
    grid: { control: "select", options: [undefined, "regular", "wide"] },
    image: { control: "select", options: [undefined, ...backgroundImages] },
    lines: { control: "select", options: [undefined, "regular", "wide"] },
    mask: { control: "select", options: [undefined, "fixed-spotlight", "cursor-spotlight"] },
    overlay: { control: "select", options: [undefined, ...backgroundOverlays] },
    pattern: { control: "select", options: [undefined, ...backgroundPatterns] },
    radius: { control: "select", options: ["none", "sm", "md", "lg", "xl", "2xl", "full"] },
    shadow: { control: "select", options: ["none", "xs", "sm", "md", "lg"] },
    surface: { control: "select", options: [...backgroundSurfaces] },
  },
  component: Background,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Background",
} satisfies Meta<typeof Background>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Surfaces: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-2">
      {backgroundSurfaces.map((surface) => (
        <Background className="h-20" key={surface} radius="sm" surface={surface}>
          <p className="p-2 text-xs">{surface}</p>
        </Background>
      ))}
    </div>
  ),
};

export const Gradients: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-2">
      {backgroundGradients.map((gradient) => (
        <Background className="h-20" gradient={gradient} key={gradient} radius="sm">
          <p className="p-2 text-xs">{gradient}</p>
        </Background>
      ))}
    </div>
  ),
};

export const CustomGradient: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-2">
      {(["linear", "radial", "layered-radial", "spotlight-preview"] as const).map((type) => (
        <Background
          className="h-24"
          customGradient={{ from: "primary", to: "accent", type }}
          key={type}
          radius="sm"
        >
          <p className="p-2 text-xs">{type}</p>
        </Background>
      ))}
    </div>
  ),
};

export const Effects: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-2">
      {backgroundEffects.map((effect) => (
        <Background className="h-24" effect={effect} key={effect} radius="sm">
          <p className="p-2 text-xs">{effect}</p>
        </Background>
      ))}
    </div>
  ),
};

export const Layers: Story = {
  args: {
    blur: "md",
    dots: "fine",
    gradient: "primary",
    overlay: "subtle",
    pattern: "noise",
    surface: "transparent",
  },
};

export const Animated: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-2">
      {backgroundAnimations.map((animation) => (
        <Background animation={animation} className="h-24" key={animation} radius="sm">
          <p className="p-2 text-xs">{animation}</p>
        </Background>
      ))}
    </div>
  ),
};

export const CursorSpotlight: Story = {
  args: { gradient: "primary", mask: "cursor-spotlight" },
};

export const FixedSpotlight: Story = {
  args: { gradient: "accent", mask: "fixed-spotlight" },
};
