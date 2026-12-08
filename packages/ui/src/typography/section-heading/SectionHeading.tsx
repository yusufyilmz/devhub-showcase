import { cn } from "cn";

import { Eyebrow } from "../Eyebrow";
import { responsiveSectionHeadingSizes, sectionHeadingSizes } from "./styles";
import type { SectionHeadingLevel, SectionHeadingProps } from "./types";

const headingTags: Record<SectionHeadingLevel, "h1" | "h2" | "h3"> = { 1: "h1", 2: "h2", 3: "h3" };

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  level,
  variant = "standard",
  layout = "standalone",
  accent,
  actions,
  stat,
  className,
}: SectionHeadingProps) {
  const Heading = headingTags[level];
  const editorial = variant === "library" || variant === "library-stat";
  return (
    <div
      className={cn(
        "section-frame-heading @container grid min-w-0 gap-s",
        editorial && "gap-md",
        className,
      )}
      data-heading-layout={layout}
    >
      {eyebrow &&
        (editorial ? (
          <Eyebrow className="text-muted-foreground">{eyebrow}</Eyebrow>
        ) : (
          <p className="eyebrow m-0 text-sm font-medium tracking-wide text-muted-foreground wrap-anywhere">
            {eyebrow}
          </p>
        ))}
      <div className="grid min-w-0 gap-sm">
        <Heading
          className={cn(
            "m-0 text-balance font-semibold tracking-tight wrap-anywhere",
            layout === "responsive"
              ? responsiveSectionHeadingSizes[variant]
              : sectionHeadingSizes[variant],
          )}
          data-heading-variant={variant}
          id={id}
        >
          {title}
          {accent && (
            <span className={cn("block text-primary", editorial && "text-muted-foreground")}>
              {accent}
            </span>
          )}
        </Heading>
        {description && (
          <p className="m-0 max-w-prose text-pretty text-muted-foreground wrap-anywhere">
            {description}
          </p>
        )}
      </div>
      {stat && (
        <div className="grid min-w-0 gap-xs border-s-2 border-primary ps-md wrap-anywhere">
          <div className="flex flex-wrap items-baseline gap-sm">
            <p className="m-0 text-[4rem] leading-none font-semibold tracking-tight tabular-nums text-primary">
              {stat.value}
            </p>
            <p className="m-0 text-sm">{stat.label}</p>
          </div>
          {stat.description && (
            <p className="m-0 text-sm text-muted-foreground">{stat.description}</p>
          )}
          {stat.caption && (
            <p className="m-0 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
              {stat.caption}
            </p>
          )}
        </div>
      )}
      {actions && (
        <div className="flex min-w-0 flex-wrap items-center gap-s [&>*]:max-w-full">{actions}</div>
      )}
    </div>
  );
}
