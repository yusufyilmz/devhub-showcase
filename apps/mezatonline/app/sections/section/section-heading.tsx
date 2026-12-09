import { cn } from "cn";

import type { SectionHeadingLevel, SectionHeadingProps } from "./types";

const headingTags: Record<SectionHeadingLevel, "h1" | "h2" | "h3"> = {
  1: "h1",
  2: "h2",
  3: "h3",
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  level,
  className,
}: SectionHeadingProps) {
  const HeadingTag = headingTags[level];
  return (
    <div className={cn("grid gap-2", className)}>
      {eyebrow ? (
        <p className="m-0 text-[length:var(--type-meta)] font-semibold tracking-wider text-muted-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <div className="grid gap-2">
        <HeadingTag
          className="m-0 font-display text-[length:var(--type-section)] leading-[var(--type-section-leading)] tracking-tight text-balance"
          id={id}
        >
          {title}
        </HeadingTag>
        {description ? (
          <p className="m-0 max-w-prose text-[length:var(--type-body)] leading-[var(--type-body-leading)] text-pretty text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
