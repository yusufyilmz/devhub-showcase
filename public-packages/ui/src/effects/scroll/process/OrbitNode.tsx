import { type MotionValue, m, useTransform } from "framer-motion";

import { cn } from "../../../styles/cn";

/** Orbit radius in pixels. */
export const orbitRadius = 180;

/** One step on the orbit wheel. */
export function OrbitNode({
  active,
  angle,
  onSelect,
  rotation,
  title,
}: {
  active: boolean;
  angle: number;
  onSelect: () => void;
  rotation: MotionValue<number>;
  title: string;
}) {
  // Counter-rotate by the node's place and the wheel's turn so the label stays upright.
  const upright = useTransform(rotation, (value) => -(angle + value));
  return (
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 size-0"
      style={{ transform: `rotate(${angle}deg) translateX(${orbitRadius}px)` }}
    >
      <m.button
        aria-current={active ? "step" : undefined}
        className={cn(
          "group pointer-events-auto absolute -top-5 -left-5 flex h-10 cursor-pointer items-center rounded-full pe-md outline-none focus-visible:outline-2 focus-visible:outline-ring",
        )}
        onClick={onSelect}
        style={{ originX: "1.25rem", originY: "50%", rotate: upright }}
        type="button"
      >
        {/* Only the dot shows; its box keeps a 40px press target and centres it on the orbit. */}
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center">
          <span
            className={cn(
              "rounded-full",
              active ? "size-3 bg-primary" : "size-2 bg-muted-foreground group-hover:bg-foreground",
            )}
          />
        </span>
        <span
          className={cn(
            "max-w-56 truncate text-sm",
            // Only the active label shows by default; others stay available to assistive tech and
            // appear on hover or keyboard focus, so clipped labels at the orbit edge never show half-words.
            active
              ? "not-sr-only font-semibold text-foreground"
              : "sr-only text-muted-foreground group-hover:not-sr-only group-focus-visible:not-sr-only",
          )}
        >
          {title}
        </span>
      </m.button>
    </div>
  );
}
