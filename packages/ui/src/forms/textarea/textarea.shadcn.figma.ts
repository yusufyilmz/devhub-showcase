// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=8-268
// source=packages/ui/src/forms/textarea/textarea.tsx
// component=Textarea

import figma from "figma";

import { jsxStringProp, jsxText, text } from "../../../scripts/code-connect/shadcn/layers";

const layer = figma.selectedInstance;
const withLabel = layer.getBoolean("label");
const withButton = layer.getEnum("type", { default: false, "with button": true });
const withHint = !withButton && layer.getBoolean("helper text");
const disabled = layer.getEnum("state", { Default: false, disabled: true });
const label = text(layer, "label", "Your message");
const placeholder = text(layer, "Type your message here", "Type your message here");
const hint = text(layer, "helper text", "Your message will be copied to the support team.");
const action = withButton ? layer.findInstance("button") : null;
const buttonText =
  action?.type === "INSTANCE"
    ? action.findLayers((child) => child.type === "TEXT").find((child) => child.type === "TEXT")
    : undefined;
const { renderProp } = figma.helpers.react;
const imports = [
  'import { Textarea } from "@shared/ui/core/textarea";',
  'import { Label } from "@shared/ui/core/label";',
  'import { Button } from "@shared/ui/button";',
];

export default {
  example: figma.code`
    <div className="grid gap-2">
      ${withLabel ? figma.code`<Label htmlFor="foundation-message">${jsxText(label)}</Label>` : null}
      <Textarea id="foundation-message"${jsxStringProp("placeholder", placeholder)}${renderProp("disabled", disabled)}${jsxStringProp("aria-label", withLabel ? undefined : label)}${renderProp("aria-describedby", withHint ? "foundation-message-hint" : undefined)} />
      ${withHint ? figma.code`<p id="foundation-message-hint" className="text-sm text-muted-foreground">${jsxText(hint)}</p>` : null}
      ${withButton ? figma.code`<Button>${jsxText(buttonText?.textContent ?? "Send message")}</Button>` : null}
    </div>
  `,
  id: "shadcn-foundation-textarea",
  imports: imports.filter(
    (_, index) => index === 0 || (index === 1 && withLabel) || (index === 2 && withButton),
  ),
  metadata: { nestable: true },
};
