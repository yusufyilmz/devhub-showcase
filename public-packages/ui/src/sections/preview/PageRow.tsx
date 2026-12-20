import type { ReactElement, ReactNode } from "react";

import { cn } from "../../styles/cn";
import { ThemeScope, type ThemeScopeProps } from "../../theme/theme-scope";
import { shellWidth } from "../composition/CompositionFrame";
import { previewSpacing, splitStyle } from "./layout";

export type PageRowProps = {
  slots: readonly ReactElement[];
  pinnedIndex?: number;
  scope?: Pick<ThemeScopeProps, "brand" | "appearance" | "mode" | "theme">;
  className?: string;
  backgroundUrl?: string;
  id?: string;
  gap?: keyof typeof previewSpacing;
  leftPercent?: number;
  minHeight?: number | "half" | "full";
  width?: "reading" | "contained" | "bleed";
  surface?: "plain" | "tinted" | "muted" | "gradient";
  tools?: ReactNode;
};

const tint = "color-mix(in srgb, var(--primary) 10%, var(--background))";
function rowBackground({ surface, backgroundUrl }: PageRowProps) {
  const backgroundColor =
    surface === "muted" ? "var(--muted)" : surface === "tinted" ? tint : undefined;
  const layers: string[] = [];
  // Keep the approved image visible through the authored surface.
  const paint = (color: string) =>
    backgroundUrl ? `color-mix(in srgb, ${color} 76%, transparent)` : color;
  if (surface === "gradient")
    layers.push(
      `linear-gradient(135deg, ${paint(tint)}, ${paint("var(--background)")} 58%, ${paint("var(--muted)")})`,
    );
  else if (backgroundUrl && backgroundColor)
    layers.push(`linear-gradient(${paint(backgroundColor)}, ${paint(backgroundColor)})`);
  if (backgroundUrl) layers.push(`url("${backgroundUrl}")`);
  return { backgroundColor, backgroundImage: layers.join(", ") || undefined };
}

function rowStyle(group: PageRowProps) {
  const { gap, leftPercent, minHeight } = group;
  return {
    ...splitStyle(leftPercent ?? 50, gap ? previewSpacing[gap] : "var(--spacing-lg)"),
    ...rowBackground(group),
    minHeight: minHeight === "half" ? "50svh" : minHeight === "full" ? "100svh" : minHeight,
  };
}

/** Slots are rendered by the host after applying visibility and access rules. */
export function PageRow(props: PageRowProps) {
  const { slots, pinnedIndex, scope, className, id, width, minHeight, tools } = props;
  return (
    <div className={cn("min-w-0", width !== "bleed" && shellWidth, className)}>
      <ThemeScope
        {...scope}
        className={cn(
          "grid min-w-0 bg-cover bg-center",
          slots.length === 2 && "@min-[48rem]:grid-cols-(--columns)",
          width === "reading" && "mx-auto w-full max-w-prose",
          minHeight && slots.length === 1 && "content-center",
        )}
        data-page-width={width ?? "contained"}
        data-row={id}
        style={rowStyle(props)}
      >
        {slots.map((slot, index) =>
          index === pinnedIndex ? (
            <div className="min-w-0" key={slot.key}>
              <div className="@min-[48rem]:sticky @min-[48rem]:top-(--spacing-xl)">{slot}</div>
            </div>
          ) : (
            slot
          ),
        )}
        {tools}
      </ThemeScope>
    </div>
  );
}
