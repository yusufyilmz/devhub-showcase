// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=740-8082
// source=public-packages/ui/src/layout/background/Background.tsx
// component=Background

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

/** Each decorative layer is a swapped instance; its own variant enum carries the value. */
const layer = (name: string) => {
  const swap = instance.getInstanceSwap(name);
  return swap?.type === "INSTANCE" ? swap : undefined;
};

const surface = layer("Surface")?.getEnum("Type", {
  accent: "accent",
  card: "card",
  default: "default",
  destructive: "destructive",
  info: "info",
  muted: "muted",
  popover: "popover",
  primary: "primary",
  secondary: "secondary",
  success: "success",
  transparent: "transparent",
  warning: "warning",
});

const gradient = layer("Gradient")?.getEnum("gradient", {
  accent: "accent",
  cosmic: "cosmic",
  earth: "earth",
  fire: "fire",
  forest: "forest",
  ice: "ice",
  ocean: "ocean",
  platform: "platform",
  primary: "primary",
  rainbow: "rainbow",
  secondary: "secondary",
  sky: "sky",
  sunset: "sunset",
});

const effect = layer("Effect")?.getEnum("effect", {
  aurora: "aurora",
  eclipse: "eclipse",
  "folded-light": "folded-light",
  grain: "grain",
  grid: "grid",
  "home-orbit": "home-orbit",
  "login-orbit": "login-orbit",
  mesh: "mesh",
  "milky-way": "milky-way",
  orbs: "orbs",
  platform: "platform",
  "portfolio-halo": "portfolio-halo",
  spotlight: "spotlight",
  waves: "waves",
});

const image = layer("Image mask")?.getEnum("image", {
  blobs: "blobs",
  circuit: "circuit",
  constellation: "constellation",
  rings: "rings",
  topo: "topo",
  triangles: "triangles",
});

const pattern = layer("Pattern")?.getEnum("pattern", {
  diagonal: "diagonal",
  dots: "dots",
  grid: "grid",
  noise: "noise",
  stripes: "stripes",
  waves: "waves",
});

const overlay = layer("Overlay")?.getEnum("overlay", {
  accent: "accent",
  gradient: "gradient",
  medium: "medium",
  primary: "primary",
  strong: "strong",
  subtle: "subtle",
});

const blur = layer("Backdrop blur")?.getEnum("blur", {
  "2xl": "2xl",
  "3xl": "3xl",
  lg: "lg",
  md: "md",
  sm: "sm",
  xl: "xl",
});

const dots = layer("Dots")?.getEnum("dots", { fine: "fine", wide: "wide" });
const grid = layer("Grid")?.getEnum("grid", { regular: "regular", wide: "wide" });
const lines = layer("Lines")?.getEnum("lines", { regular: "regular", wide: "wide" });
const mask = layer("Mask")?.getEnum("mask", {
  "cursor-spotlight": "cursor-spotlight",
  "fixed-spotlight": "fixed-spotlight",
});
const animation = layer("Animation")?.getEnum("animation", {
  bounce: "bounce",
  float: "float",
  glow: "glow",
  ping: "ping",
  pulse: "pulse",
  spin: "spin",
  wiggle: "wiggle",
});

const material = layer("Material")?.getEnum("Material", {
  Floating: "floating",
  Frosted: "frosted",
  Glass: "glass",
  Iridescent: "iridescent",
  Metallic: "metallic",
  Translucent: "translucent",
});
const lighting = layer("Lighting")?.getEnum("Lighting", {
  Accent: "accent",
  Ambient: "ambient",
  Directional: "directional",
  "Edge glow": "edge",
});
const borderEffect = layer("Border effect")?.getEnum("Effect", {
  "Beam end": "beam",
  "Beam start": "beam",
  Gradient: "gradient",
  Reflective: "reflective",
  "Shine end": "shine",
  "Shine start": "shine",
});

/** Structured gradient is the alternative to the named gradient, so it only appears without one. */
const customGradient = gradient
  ? undefined
  : layer("Custom gradient")?.getEnum("gradient", {
      "layered-radial": figma.code` customGradient={{ type: "layered-radial", x: 50, y: 20 }}`,
      linear: figma.code` customGradient={{ type: "linear" }}`,
      radial: figma.code` customGradient={{ type: "radial", x: 25, y: 0 }}`,
      "spotlight-preview": figma.code` customGradient={{ type: "spotlight-preview", x: 50, y: 30 }}`,
    });

export default {
  example: figma.code`<Background${renderProp("surface", surface)}${renderProp("gradient", gradient)}${renderProp("pattern", pattern)}${renderProp("effect", effect)}${renderProp("material", material)}${renderProp("lighting", lighting)}${renderProp("borderEffect", borderEffect)}${renderProp("image", image)}${renderProp("overlay", overlay)}${renderProp("blur", blur)}${renderProp("dots", dots)}${renderProp("grid", grid)}${renderProp("lines", lines)}${renderProp("mask", mask)}${renderProp("animation", animation)}${customGradient ?? ""} />`,
  id: "mystudio-v2-background",
  imports: ['import { Background } from "@mystudio/ui/background";'],
  metadata: { nestable: true },
};
