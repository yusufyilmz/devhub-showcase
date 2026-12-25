import { cn } from "../../styles/cn";

/**
 * Folded paper: a lit plane, a neutral plane behind it and the soft seam between them.
 * Decorative. The caller gives it a place and a fade, inside a positioned, isolated parent.
 */
export function FoldLight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 overflow-hidden", className)}
      data-light="fold"
    >
      <span className="absolute -top-1/4 left-[36%] h-[150%] w-[52%] rotate-[18deg] bg-primary/6" />
      <span className="absolute top-[4%] left-[74%] h-[86%] w-[46%] -rotate-[20deg] bg-foreground/4" />
      <span className="absolute -top-1/4 left-[44%] h-[150%] w-[14%] rotate-[18deg] bg-linear-to-r from-transparent via-primary/15 to-transparent" />
    </div>
  );
}
