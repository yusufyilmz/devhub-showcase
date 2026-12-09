import type { ReactNode } from "react";

import { cn } from "cn";

import { landingEyebrowClassName } from "./landing-layout";

export type SectionIntroProps = {
  align?: "center" | "left";
  className?: string;
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId: string;
  title: ReactNode;
  variant?: "landing" | "standard";
};

export function SectionIntro({
  align = "left",
  className,
  description,
  eyebrow,
  headingId,
  title,
  variant = "standard",
}: SectionIntroProps) {
  const landing = variant === "landing";

  return (
    <div
      className={cn(
        "grid min-w-0 gap-3",
        align === "center" && "mx-auto max-w-prose text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={landing ? landingEyebrowClassName : "text-sm font-semibold text-primary"}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "m-0 text-balance font-semibold tracking-tight",
          landing
            ? "font-display text-3xl font-medium sm:text-4xl [&_span]:text-primary"
            : "text-2xl sm:text-3xl",
        )}
        id={headingId}
      >
        {title}
      </h2>
      {description ? <p className="leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
}
