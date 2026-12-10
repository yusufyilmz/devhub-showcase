import { cn } from "cn";

export interface DividerProps {
  className?: string;
  /** Hides the rule from assistive technology. Use it when the rule only separates visual groups. */
  decorative?: boolean;
}

export function Divider({ className, decorative = false }: DividerProps) {
  return (
    <hr
      aria-hidden={decorative || undefined}
      className={cn("m-0 h-px w-full border-0 bg-border opacity-70", className)}
    />
  );
}
