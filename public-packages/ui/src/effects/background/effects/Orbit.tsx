import "./orbit-rings.css";

import type { ReactNode } from "react";

import { cn } from "../../../styles/cn";

const ringDotPositions = [
  "top-0 left-1/2",
  "top-1/2 left-full",
  "top-full left-1/2",
  "top-1/2 left-0",
];
const pageDotPositions = [
  "top-[13%] left-[13%]",
  "top-[13%] right-[13%]",
  "bottom-[13%] left-[13%]",
];
const beamDotPositions = ["bottom-[14%] right-[14%]", "bottom-[14%] left-[14%]"];

type OrbitVariant = "rings" | "page" | "beam";

type OrbitProps = {
  className?: string;
  icon?: ReactNode;
  variant?: OrbitVariant;
};

/** Reusable orbit artwork for hero rings, page rings and the beam composition. */
export function Orbit({ className, icon, variant = "rings" }: OrbitProps) {
  if (variant === "rings") {
    return (
      <span
        aria-hidden="true"
        className={cn("hero-orbit pointer-events-none isolate block aspect-square", className)}
      >
        <span className="hero-orbit-light" />
        <span className="hero-orbit-ring" />
        <span className="hero-orbit-ring hero-orbit-ring-inner" />
        <span className="hero-orbit-ring hero-orbit-ring-outer">
          {ringDotPositions.map((position) => (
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

  const beam = variant === "beam";
  return (
    <span
      className={cn(
        "pointer-events-none absolute top-1/2 -translate-y-1/2",
        beam
          ? "end-12 size-125 max-md:-end-32 max-md:opacity-40"
          : "left-1/2 aspect-square w-[min(100cqw,100cqh)] -translate-x-1/2",
        className,
      )}
    >
      <span className={cn("absolute inset-0", beam && "motion-wash-in")}>
        <span
          className={cn(
            "absolute rounded-full bg-radial to-transparent",
            beam ? "-inset-12 from-primary/20 to-70%" : "-inset-1/4 from-primary/15 to-65%",
          )}
        />
        {beam && (
          <span className="absolute top-1/2 -left-1/4 h-20 w-[150%] -rotate-45 bg-linear-to-r from-transparent via-primary/10 to-transparent blur-xl" />
        )}
        <span className="absolute inset-0 rounded-full border border-primary/15" />
        <span
          className={cn(
            "absolute rounded-full border border-primary/25",
            beam ? "inset-11" : "inset-[9%]",
          )}
        />
        <span
          className={cn(
            "absolute rounded-full border border-primary/30",
            beam ? "inset-22" : "inset-[18%]",
          )}
        />
        {(beam ? beamDotPositions : pageDotPositions).map((position) => (
          <span
            className={cn(
              "absolute size-3 rounded-full bg-primary/80 shadow-lg shadow-primary",
              position,
            )}
            key={position}
          />
        ))}
      </span>
      {beam && icon && (
        <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-2xl border border-primary/40 bg-primary/20 text-brand-accent shadow-lg backdrop-blur-md max-md:hidden [&>svg]:size-6">
          {icon}
        </span>
      )}
    </span>
  );
}
