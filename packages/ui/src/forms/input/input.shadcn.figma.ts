// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2-285
// source=packages/ui/src/forms/input/input.tsx
// component=Input

import figma from "figma";

import { jsxStringProp, jsxText, text } from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const small = layer.getEnum("Size", { default: false, small: true });
const state = layer.getEnum("State", {
  completed: "filled",
  default: "empty",
  disabled: "disabled",
  focused: "focused",
});
const horizontal = layer.getEnum("type", { default: false, "label to the left": true });
const withLabel = horizontal || layer.getBoolean("label");
const withHint = !horizontal && layer.getBoolean("helper text");
const withButton = !horizontal && layer.getBoolean("button");
const label = horizontal ? text(layer, "Width", "Width") : text(layer, "Email", "Email");
const hint = text(layer, "Enter your email address", "Enter your email address");
const placeholder = horizontal ? text(layer, "Add value", "Add value") : label;
const initialValue =
  state === "filled" ? (horizontal ? text(layer, "100%", "100%") : "name@example.com") : undefined;
const { renderProp } = figma.helpers.react;
const imports = [
  'import { Input } from "@shared/ui/core/input";',
  'import { Label } from "@shared/ui/core/label";',
  'import { Button } from "@shared/ui/button";',
];

export default {
  example: figma.code`
    <div${renderProp("className", horizontal ? "flex items-center gap-2" : "grid gap-2")}>
      ${withLabel ? figma.code`<Label htmlFor="foundation-input">${jsxText(label)}</Label>` : null}
      <Input id="foundation-input"${renderProp("type", horizontal ? "text" : "email")}${jsxStringProp("placeholder", placeholder)}${jsxStringProp("defaultValue", initialValue)}${renderProp("className", small ? "h-8" : undefined)}${renderProp("disabled", state === "disabled")}${jsxStringProp("aria-label", withLabel ? undefined : label)}${renderProp("aria-describedby", withHint ? "foundation-input-hint" : undefined)} />
      ${withHint ? figma.code`<p id="foundation-input-hint" className="text-sm text-muted-foreground">${jsxText(hint)}</p>` : null}
      ${withButton ? figma.code`<Button>${jsxText(text(layer, "Continue", "Subscribe"))}</Button>` : null}
    </div>
  `,
  id: "shadcn-foundation-input",
  imports: imports.filter(
    (_, index) => index === 0 || (index === 1 && withLabel) || (index === 2 && withButton),
  ),
  metadata: { nestable: true },
};
