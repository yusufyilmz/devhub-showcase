import { cn } from "../../styles/cn";

export type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorProps {
  className?: string;
  /** Hides the separator from assistive technology. Keep it announced when it splits distinct content. */
  decorative?: boolean;
  orientation?: SeparatorOrientation;
}

/** Split adjacent items with a decorative or announced rule. */
export function Separator({
  className,
  decorative = true,
  orientation = "horizontal",
}: SeparatorProps) {
  return (
    <hr
      aria-hidden={decorative || undefined}
      aria-orientation={!decorative && orientation === "vertical" ? "vertical" : undefined}
      className={separatorClasses(orientation, className)}
      data-orientation={orientation}
      role={decorative ? "none" : undefined}
    />
  );
}

function separatorClasses(orientation: SeparatorOrientation, className?: string) {
  const vertical = orientation === "vertical";
  return cn(
    "m-0 shrink-0 border-0 bg-border",
    vertical ? "h-full w-px self-stretch" : "h-px w-full",
    className,
  );
}
