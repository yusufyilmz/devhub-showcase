// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1-85
// source=packages/ui/src/buttons/button/Button.tsx
// component=Button

import figma from "figma";

import { jsxText, text } from "./layers";

const layer = figma.selectedInstance;
const kind =
  layer.getEnum("type", {
    default: "primary",
    destructive: "destructive",
    ghost: "ghost",
    "just icon": "icon",
    "just icon circle": "circle",
    link: "link",
    loading: "loading",
    outline: "outline",
    "primary button": "primary",
    subtle: "subtle",
    "with icon": "with-icon",
  } as const) ?? "primary";
const variants = {
  circle: ["default", ""],
  destructive: ["destructive", "Destructive"],
  ghost: ["ghost", "Ghost"],
  icon: ["default", ""],
  link: ["link", "Link"],
  loading: ["default", "Loading"],
  outline: ["outline", "Cancel"],
  primary: ["default", "Continue"],
  subtle: ["secondary", "Subtle"],
  "with-icon": ["default", "Login with Email"],
} as const;
const [variant, labelLayer] = variants[kind];
const iconOnly = kind === "icon" || kind === "circle";
const loading = kind === "loading";
const icon = iconOnly
  ? figma.code`<Plus aria-hidden />`
  : kind === "with-icon"
    ? figma.code`<Mail aria-hidden data-icon="inline-start" />`
    : loading
      ? figma.code`<LoaderCircle aria-hidden className="motion-safe:animate-spin" data-icon="inline-start" />`
      : null;
const iconImport = iconOnly
  ? "Plus"
  : kind === "with-icon"
    ? "Mail"
    : loading
      ? "LoaderCircle"
      : null;
const { renderProp } = figma.helpers.react;
const imports = ['import { Button } from "@shared/ui/button";'];

export default {
  example: figma.code`<Button${renderProp("variant", variant)}${renderProp("size", iconOnly ? "icon" : undefined)}${renderProp("className", kind === "circle" ? "rounded-full" : undefined)}${renderProp("aria-label", iconOnly ? "Add" : undefined)}${loading ? ' disabled aria-busy="true"' : ""}>${icon}${labelLayer ? jsxText(text(layer, labelLayer, labelLayer)) : null}</Button>`,
  id: "shadcn-foundation-button",
  imports: iconImport ? [...imports, `import { ${iconImport} } from "lucide-react";`] : imports,
  metadata: { nestable: true },
};
