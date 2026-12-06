import type { CSSProperties } from "react";

import { BackgroundCursorMask } from "./BackgroundCursorMask";
import type { BackgroundProps } from "./types";

type LayerProps = Pick<BackgroundProps, "dots" | "grid" | "lines" | "mask"> & {
  gradient?: Exclude<BackgroundProps["gradient"], string | null>;
};

function cssLength(value: number | string | undefined, unit: "px" | "%") {
  return typeof value === "number" ? `${value}${unit}` : value;
}

function cssAngle(value: number | undefined) {
  return value === undefined ? undefined : `${value}deg`;
}

export function BackgroundLayers({ dots, gradient, grid, lines, mask }: LayerProps) {
  const gradientVisible = gradient && gradient.display !== false;
  const gridVisible = grid && grid.display !== false;
  const linesVisible = lines && lines.display !== false;
  const dotsVisible = dots && dots.display !== false;

  if (!(gradientVisible || gridVisible || linesVisible || dotsVisible)) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-background-layers=""
      data-background-mask={mask ? "" : undefined}
      style={
        {
          "--background-mask-radius": cssLength(mask?.radius, "%"),
          "--background-mask-x": cssLength(mask?.x, "%"),
          "--background-mask-y": cssLength(mask?.y, "%"),
        } as CSSProperties
      }
    >
      {gradientVisible && (
        <div
          data-background-gradient={gradient.type}
          data-background-layer="gradient"
          style={
            {
              "--background-angle": cssAngle(gradient.angle),
              "--background-color-end": gradient.colorEnd,
              "--background-color-start": gradient.colorStart,
              "--background-height": cssLength(gradient.height, "%"),
              "--background-width": cssLength(gradient.width, "%"),
              "--background-x": cssLength(gradient.x, "%"),
              "--background-y": cssLength(gradient.y, "%"),
              opacity: gradient.opacity,
            } as CSSProperties
          }
        />
      )}
      {gridVisible && (
        <div
          data-background-layer="grid"
          style={
            {
              "--background-color": grid.color,
              "--background-height": cssLength(grid.height, "px"),
              "--background-thickness": cssLength(grid.thickness, "px"),
              "--background-width": cssLength(grid.width, "px"),
              opacity: grid.opacity,
            } as CSSProperties
          }
        />
      )}
      {linesVisible && (
        <div
          data-background-layer="lines"
          style={
            {
              "--background-angle": cssAngle(lines.angle),
              "--background-color": lines.color,
              "--background-size": cssLength(lines.size, "px"),
              "--background-thickness": cssLength(lines.thickness, "px"),
              opacity: lines.opacity,
            } as CSSProperties
          }
        />
      )}
      {dotsVisible && (
        <div
          data-background-layer="dots"
          style={
            {
              "--background-color": dots.color,
              "--background-size": cssLength(dots.size, "px"),
              "--background-thickness": cssLength(dots.radius, "px"),
              opacity: dots.opacity,
            } as CSSProperties
          }
        />
      )}
      {mask?.cursor && <BackgroundCursorMask />}
    </div>
  );
}
