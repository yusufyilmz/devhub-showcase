/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */
import { colors, sizes, statusIndicatorClassName } from "./styles";
import type { StatusIndicatorProps } from "./types";

export function StatusIndicator({
  size = "m",
  color = "green",
  ariaLabel,
  decorative = false,
  label,
}: StatusIndicatorProps) {
  const className = statusIndicatorClassName(sizes[size], colors[color] ?? colors.gray);
  if (decorative) return <span aria-hidden="true" className={className} />;
  if (label) {
    return (
      <span className="inline-flex items-center gap-xs text-sm">
        <span aria-hidden="true" className={className} />
        {label}
      </span>
    );
  }
  return (
    <span aria-label={ariaLabel ?? `${color} status indicator`} className={className} role="img" />
  );
}
