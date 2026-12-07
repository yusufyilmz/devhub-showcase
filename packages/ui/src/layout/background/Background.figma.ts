// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=398-8978
// source=packages/ui/src/layout/background/Background.tsx
// component=Background

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const starterVariant = instance.getEnum("variant", {
  card: "card",
  default: "default",
  muted: "muted",
  transparent: "transparent",
});
const surface = instance.getInstanceSwap("Surface");
const variant =
  surface?.type === "INSTANCE"
    ? (surface.getEnum("variant", {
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
      }) ?? starterVariant)
    : starterVariant;
const layered = figma.code` gradient={{ height: 95, width: 75, x: 50, y: 20 }} grid={{ height: 72, opacity: 0.5, width: 72 }} lines={{ angle: 35, opacity: 0.35, size: 18 }} dots={{ opacity: 0.65, radius: 1.5, size: 24 }}`;
const treatment = instance.getEnum("effect", {
  aurora: figma.code` effect="aurora"`,
  dots: figma.code` dots={{ radius: 1.5, size: 18 }}`,
  grain: figma.code` effect="grain"`,
  grid:
    starterVariant === "card"
      ? figma.code` grid={{ height: 24, width: 36 }}`
      : figma.code` effect="grid"`,
  // These recipes also use ornaments provided by the owning hero compositions.
  "home-orbit": figma.code` effect="aurora"`,
  layered,
  "layered-spotlight": figma.code`${layered} mask={{ cursor: true, radius: 80, x: 50, y: 30 }}`,
  "linear-gradient": figma.code` gradient={{ angle: 135, type: "linear" }}`,
  lines: figma.code` lines={{ angle: 35, size: 14 }}`,
  mesh: figma.code` effect="mesh"`,
  none: undefined,
  orbs: figma.code` effect="orbs"`,
  "portfolio-halo": figma.code` effect="aurora"`,
  "radial-gradient": figma.code` gradient={{ x: 25, y: 0 }}`,
  spotlight: figma.code` effect="spotlight"`,
  waves: figma.code` effect="waves"`,
});

export default {
  example: figma.code`<Background${renderProp("variant", variant)}${treatment ?? ""} />`,
  id: "mydevstudio-background",
  imports: ['import { Background } from "@shared/ui/layout";'],
  metadata: { nestable: true },
};
