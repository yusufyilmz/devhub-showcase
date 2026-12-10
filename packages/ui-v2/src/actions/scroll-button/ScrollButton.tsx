import { cn } from "cn";
import { ArrowDown, ArrowUp } from "lucide-react";

export type ScrollButtonProps = {
  direction?: "up" | "down";
  /** Defaults to "Scroll to top" or "Scroll to next section". */
  "aria-label"?: string;
  onClick: () => void;
  className?: string;
};

export function ScrollButton({
  direction = "down",
  onClick,
  className,
  ...props
}: ScrollButtonProps) {
  const Icon = direction === "up" ? ArrowUp : ArrowDown;
  const label =
    props["aria-label"] ?? (direction === "up" ? "Scroll to top" : "Scroll to next section");
  return (
    <button
      aria-label={label}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "motion-press",
        className,
      )}
      data-slot="scroll-button"
      onClick={onClick}
      type="button"
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
