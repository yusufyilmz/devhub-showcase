import { cn } from "@shared/theme/cn";

export type SpinnerProps = {
  /** Accessible name announced while the spinner is shown. */
  label?: string;
  className?: string;
};

/** A CSS-only ring. The spin is decorative, so it stops under reduced motion and "none" animation. */
export function Spinner({ label = "Loading", className }: SpinnerProps) {
  return (
    <span
      aria-label={label}
      className={cn(
        "inline-block size-[1em] shrink-0 rounded-full border-2 border-current border-t-transparent text-primary motion-spin",
        className,
      )}
      data-slot="spinner"
      role="status"
    />
  );
}
