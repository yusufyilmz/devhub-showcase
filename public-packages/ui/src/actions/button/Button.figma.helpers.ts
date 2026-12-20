import figma from "figma";

export const buttonTemplate = {
  id: "mydevstudio-v2-button-expressive",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const variant = instance.getEnum("Type", {
      default: "default",
      destructive: "destructive",
      ghost: "ghost",
      link: "link",
      outline: "outline",
      primary: "primary",
      secondary: "secondary",
      subtle: "subtle",
      text: "text",
      unstyled: "unstyled",
    });
    const size = instance.getEnum("size", {
      default: "default",
      icon: "icon",
      "icon-control": "icon-control",
      "icon-lg": "icon-lg",
      "icon-sm": "icon-sm",
      "icon-xs": "icon-xs",
      lg: "lg",
      md: "md",
      sm: "sm",
      xl: "xl",
      xs: "xs",
    });
    const iconControl = size === "icon-control";
    const iconOnly = size?.startsWith("icon");
    const disabled = instance.getEnum("disabled", { false: false, true: true });
    const loading = instance.getEnum("loading", { false: false, true: true });
    const iconImports = new Set<string>();
    const swap = (name: string, enabled = true) => {
      const handle = enabled ? instance.getInstanceSwap(name) : undefined;
      if (handle?.type !== "INSTANCE") return undefined;
      // The library has an arrow-up-right glyph without a published icon template.
      if (!handle.hasCodeConnect() && handle.symbolId === "4:4875") {
        iconImports.add('import { ArrowUpRight } from "lucide-react";');
        return figma.code`<ArrowUpRight aria-hidden="true" />`;
      }
      return handle.executeTemplate().example;
    };
    const startIcon = swap("startIcon", iconOnly || instance.getBoolean("Show start icon"));
    const endIcon = swap("endIcon", instance.getBoolean("Show end icon"));
    const fallbackIcon = iconOnly && !startIcon;

    const appearanceLayer = instance.getInstanceSwap("Appearance");
    const appearance =
      appearanceLayer?.type === "INSTANCE"
        ? appearanceLayer.getEnum("Appearance", {
            Aurora: "aurora",
            Classic: "classic",
            Glass: "glass",
            Luminous: "luminous",
            Signature: "signature",
          })
        : undefined;
    const effectLayer = instance.getInstanceSwap("Effect");
    const effect =
      effectLayer?.type === "INSTANCE"
        ? effectLayer.getEnum("Effect", {
            None: "none",
            Shimmer: "shimmer",
            Spotlight: "spotlight",
          })
        : undefined;

    return {
      example: figma.code`<Button${renderProp("presentation", iconControl ? "icon" : undefined)}${renderProp("variant", variant)}${renderProp("size", iconControl ? undefined : size)}${renderProp("aria-label", iconOnly ? "Add project" : undefined)}${renderProp("appearance", appearance)}${renderProp("effect", effect)}${renderProp("disabled", disabled)}${renderProp("loading", loading)}${renderProp("loadingLabel", loading ? instance.getString("Loading label") : undefined)}${startIcon && !iconOnly ? figma.code` startIcon={${startIcon}}` : ""}${endIcon ? figma.code` endIcon={${endIcon}}` : ""}>${iconOnly ? (startIcon ?? figma.code`<Plus aria-hidden="true" />`) : instance.getString("Label")}</Button>`,
      imports: [
        'import { Button } from "@mydevstudio/ui/button";',
        ...iconImports,
        ...(fallbackIcon ? ['import { Plus } from "lucide-react";'] : []),
      ],
      metadata: { nestable: true },
    };
  },
};
