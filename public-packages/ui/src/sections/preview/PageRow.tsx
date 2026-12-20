"use client";

import { type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";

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
    // The editor provides a size container. With no container, cqh falls back to svh.
    minHeight: minHeight === "half" ? "50cqh" : minHeight === "full" ? "100cqh" : minHeight,
  };
}

function PinnedColumn({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<number>();
  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const viewport = node.closest<HTMLElement>("[data-preview-viewport]");
    const header = node.closest("main, section[tabindex='-1']")?.previousElementSibling;
    function measure() {
      if (!node) return;
      const available = viewport?.clientHeight ?? window.innerHeight;
      const height = node.offsetHeight;
      const style = header?.matches("[data-page-header]") && getComputedStyle(header);
      const above =
        header instanceof HTMLElement &&
        style &&
        (style.position === "sticky" || style.position === "fixed")
          ? header.offsetHeight + (Number.parseFloat(style.top) || 0)
          : 0;
      const gap = Math.max(0, (Number.parseFloat(getComputedStyle(node).top) || 0) - (offset ?? 0));
      setOffset(height > 0 && height + above + gap * 2 <= available ? above : undefined);
    }
    const observer =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(node);
    if (header) observer?.observe(header);
    if (viewport) observer?.observe(viewport);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [offset]);
  return (
    <div className="min-w-0 wrap-anywhere">
      <div
        className={offset !== undefined ? "@min-[48rem]:sticky" : undefined}
        data-pinned-column=""
        ref={rail}
        style={{ top: `calc(var(--spacing-xl) + ${offset ?? 0}px)` }}
      >
        {children}
      </div>
    </div>
  );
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
          slots.length === 2 && index === pinnedIndex ? (
            <PinnedColumn key={slot.key}>{slot}</PinnedColumn>
          ) : (
            slot
          ),
        )}
        {tools}
      </ThemeScope>
    </div>
  );
}
