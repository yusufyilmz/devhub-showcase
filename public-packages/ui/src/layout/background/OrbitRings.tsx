import "./orbit-rings.css";

import { cn } from "../../styles/cn";

const dotPositions = ["top-0 left-1/2", "top-1/2 left-full", "top-full left-1/2", "top-1/2 left-0"];

/** Three slowly turning rings with a local light, sized and placed by `className`. Spans keep it valid inside inline hosts. */
export function OrbitRings({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("hero-orbit pointer-events-none isolate block aspect-square", className)}
    >
      <span className="hero-orbit-light" />
      <span className="hero-orbit-ring" />
      <span className="hero-orbit-ring hero-orbit-ring-inner" />
      <span className="hero-orbit-ring hero-orbit-ring-outer">
        {dotPositions.map((position) => (
          <span
            className={cn(
              "absolute size-3 -translate-1/2 rounded-full border-2 border-background bg-primary opacity-80 shadow-[0_0_14px_var(--primary)]",
              position,
            )}
            key={position}
          />
        ))}
      </span>
    </span>
  );
}
