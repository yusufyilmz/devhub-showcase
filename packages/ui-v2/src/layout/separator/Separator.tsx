import { cn } from "cn";

export type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorProps {
  className?: string;
  /** Hides the separator from assistive technology. Keep it announced when it splits distinct content. */
  decorative?: boolean;
  orientation?: SeparatorOrientation;
}

export function Separator({
  className,
  decorative = true,
  orientation = "horizontal",
}: SeparatorProps) {
  const vertical = orientation === "vertical";
  const classes = cn(
    "m-0 shrink-0 border-0 bg-border",
    vertical ? "h-full w-px self-stretch" : "h-px w-full",
    className,
  );
  if (decorative) {
    return <div className={classes} data-orientation={orientation} role="none" />;
  }
  return (
    <hr
      aria-orientation={vertical ? "vertical" : undefined}
      className={classes}
      data-orientation={orientation}
    />
  );
}
