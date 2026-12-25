"use client";

import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "../../styles/cn";
import { type ThemeScopeProps, ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { shellWidth } from "../composition/CompositionFrame";
import { previewSpacing, splitStyle } from "./layout";
import { MotionBackground } from "./MotionBackground";

export type PageRowProps = {
  slots: readonly ReactElement[];
  pinnedIndex?: number;
  scope?: Pick<ThemeScopeProps, "brand" | "appearance" | "mode" | "theme">;
  className?: string;
  /** A host-resolved still image or the approved poster for backgroundMotion. */
  backgroundUrl?: string;
  backgroundMotion?: Omit<ComponentProps<typeof MotionBackground>, "kind" | "still" | "poster">;
  id?: string;
  gap?: keyof typeof previewSpacing;
  leftPercent?: number;
  minHeight?: number | "half" | "full";
  width?: "reading" | "contained" | "bleed";
  surface?: "plain" | "tinted" | "muted" | "gradient";
  tools?: ReactNode;
};

const tint = "color-mix(in srgb, var(--primary) 10%, var(--background))";
function rowBackground({
  surface,
  backgroundUrl,
}: Pick<PageRowProps, "surface" | "backgroundUrl">) {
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

function rowHeight(value: PageRowProps["minHeight"]) {
  // The editor provides a size container. With no container, cqh falls back to svh.
  return value === "half" ? "50cqh" : value === "full" ? "100cqh" : value;
}

function PinnedColumn({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<number>();
  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const viewport = node.closest<HTMLElement>("[data-preview-viewport]");
    const header = node.closest("[data-page-header] + [tabindex='-1']")?.previousElementSibling;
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
  const {
    slots,
    pinnedIndex,
    scope,
    className,
    id,
    width,
    minHeight,
    tools,
    backgroundUrl,
    backgroundMotion,
  } = props;
  const motion = backgroundUrl && backgroundMotion?.src ? backgroundMotion : undefined;
  const flush = width === "bleed" && props.gap === "none" && slots.length === 2;
  const columns = splitStyle(
    props.leftPercent ?? 50,
    props.gap ? previewSpacing[props.gap] : "var(--spacing-lg)",
  );
  const surface = {
    ...rowBackground({ backgroundUrl: motion ? undefined : backgroundUrl, surface: props.surface }),
    minHeight: rowHeight(minHeight),
  };
  const content = (
    <>
      {slots.map((slot, index) =>
        slots.length === 2 && index === pinnedIndex ? (
          <PinnedColumn key={slot.key}>{slot}</PinnedColumn>
        ) : (
          slot
        ),
      )}
      {tools}
    </>
  );
  const grid = cn(
    "grid min-w-0",
    slots.length === 2 && "@min-[48rem]:grid-cols-(--columns)",
    width === "reading" && "mx-auto w-full max-w-prose",
    minHeight && slots.length === 1 && "content-center",
  );
  return (
    <div
      className={cn(
        "min-w-0",
        !motion && width !== "bleed" && shellWidth,
        // Edge-to-edge rows that follow each other read as one block. Close the page gap.
        flush && "[[data-flush-row]+&]:-mt-(--spacing-xl)",
        className,
      )}
      data-flush-row={flush ? "" : undefined}
    >
      <ThemeScopeProvider
        {...scope}
        className={
          motion
            ? "relative isolate grid min-w-0 grid-rows-[auto_1fr] bg-background text-foreground"
            : cn(grid, "bg-cover bg-center")
        }
        data-page-width={width ?? "contained"}
        data-row={id}
        style={motion ? surface : { ...surface, ...columns }}
      >
        {motion && backgroundUrl ? (
          <>
            <MotionBackground
              {...motion}
              kind="video"
              overlay={motion.overlay ?? "soft"}
              still={backgroundUrl}
            />
            <div
              className={cn("relative row-start-2", width !== "bleed" && shellWidth, grid)}
              data-row-content=""
              style={columns}
            >
              {content}
            </div>
          </>
        ) : (
          content
        )}
      </ThemeScopeProvider>
    </div>
  );
}
