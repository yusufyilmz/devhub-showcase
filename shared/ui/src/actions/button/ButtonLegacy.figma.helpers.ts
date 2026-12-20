import figma from "figma";

function renderGlyph(
  icon: figma.InstanceHandle | figma.ErrorHandle | undefined,
  iconOnly: boolean,
) {
  if (icon?.type === "INSTANCE") {
    if (icon.hasCodeConnect()) return { example: icon.executeTemplate().example, imports: [] };
    if (icon.symbolId === "4:4928") {
      return {
        example: figma.code`<Bookmark aria-hidden="true" />`,
        imports: ['import { Bookmark } from "lucide-react";'],
      };
    }
  }
  return iconOnly
    ? {
        example: figma.code`<Plus aria-hidden="true" />`,
        imports: ['import { Plus } from "lucide-react";'],
      }
    : { example: "", imports: [] };
}

export const legacyButtonTemplate = {
  id: "mydevstudio-v2-button",
  render(instance: figma.InstanceHandle, iconLabel?: string) {
    const { renderProp } = figma.helpers.react;
    const variant = instance.getEnum("Type", {
      default: "default",
      destructive: "destructive",
      ghost: "ghost",
      link: "link",
      outline: "outline",
      secondary: "secondary",
    });
    const size = instance.getEnum("size", {
      default: "default",
      icon: "icon",
      "icon-control": "icon-control",
      "icon-lg": "icon-lg",
      "icon-sm": "icon-sm",
      "icon-xs": "icon-xs",
      lg: "lg",
      sm: "sm",
      xs: "xs",
    });
    const disabled = instance.getEnum("disabled", { false: false, true: true });
    const iconControl = size === "icon-control";
    const iconOnly = size?.startsWith("icon");
    const label = iconControl ? "Add project" : instance.getString("Label");
    const iconSwap =
      iconOnly || instance.getBoolean("Show icon") ? instance.getInstanceSwap("Icon") : undefined;
    const iconInstance = iconControl
      ? instance.findInstance(variant === "default" ? "Token icon / onPrimary" : "Token icon / ink")
      : iconSwap;
    const accessibleName = iconLabel && (!label || label === "Button") ? iconLabel : label;
    const glyph = renderGlyph(iconInstance, !!iconOnly);

    return {
      example: figma.code`<Button${renderProp("presentation", iconControl ? "icon" : undefined)}${renderProp("variant", variant)}${renderProp("size", iconControl ? undefined : size)}${renderProp("disabled", disabled)}${renderProp("aria-label", iconOnly ? accessibleName : undefined)}>${glyph.example}${iconOnly ? "" : label}</Button>`,
      imports: ['import { Button } from "@mydevstudio/ui/button";', ...glyph.imports],
      metadata: { nestable: true },
    };
  },
};
