import { cn } from "cn";

import { Eyebrow } from "../eyebrow";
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
  const responsiveStat = layout === "responsive" && variant === "library-stat";
  const splitStat = responsiveStat && Boolean(stat);

  return (
    <div
      className={cn(
        "section-frame-heading @container grid min-w-0",
        editorial ? "gap-md" : "gap-s",
        className,
      )}
      data-heading-layout={layout}
    >
      <div
        className={
          splitStat
            ? "grid min-w-0 gap-lg @min-[701px]:grid-cols-[minmax(0,15fr)_minmax(0,7fr)] @min-[701px]:items-center @min-[701px]:gap-2xl"
            : "contents"
        }
      >
        <div className={responsiveStat ? "grid min-w-0 gap-[1.0625rem]" : "contents"}>
          {eyebrow && (
            <HeadingEyebrow editorial={editorial} responsiveStat={responsiveStat}>
              {eyebrow}
            </HeadingEyebrow>
          )}
          <div className={responsiveStat ? "contents" : "grid min-w-0 gap-sm"}>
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
                <span className={cn("block", editorial ? "text-muted-foreground" : "text-primary")}>
                  {accent}
                </span>
              )}
            </Heading>
            {description && (
              <p
                className={cn(
                  "m-0 max-w-prose text-pretty text-muted-foreground wrap-anywhere",
                  responsiveStat &&
                    "max-w-[31.875rem] pt-[3px] text-[13px] leading-[1.9] @min-[48rem]:text-sm @min-[48rem]:leading-[1.9]",
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>
        {stat && <HeadingStat responsive={responsiveStat} stat={stat} />}
      </div>
      {actions && (
        <div className="flex min-w-0 flex-wrap items-center gap-s [&>*]:max-w-full">{actions}</div>
      )}
    </div>
  );
}

function HeadingEyebrow({
  children,
  editorial,
  responsiveStat,
}: {
  children: string;
  editorial: boolean;
  responsiveStat: boolean;
}) {
  if (editorial) {
    return (
      <Eyebrow
        className={cn(
          "text-muted-foreground",
          responsiveStat && "text-[10px] tracking-[0.13em] normal-case",
        )}
      >
        {children}
      </Eyebrow>
    );
  }
  return (
    <p className="eyebrow m-0 text-sm font-medium tracking-wide text-muted-foreground wrap-anywhere">
      {children}
    </p>
  );
}

function HeadingStat({
  stat,
  responsive,
}: {
  stat: NonNullable<SectionHeadingProps["stat"]>;
  responsive: boolean;
}) {
  return (
    <div
      className={cn(
        "grid min-w-0 border-primary wrap-anywhere",
        responsive
          ? "border-s ps-[calc(1.25rem-1px)] @min-[701px]:ps-[calc(var(--spacing-xl)-1px)]"
          : "gap-xs border-s-2 ps-[var(--spacing-md)]",
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-[var(--spacing-md)] gap-y-1">
        <p
          className={cn(
            "m-0 text-[4rem] leading-none tabular-nums text-primary",
            responsive
              ? "font-medium tracking-[-0.07em] @min-[48rem]:text-7xl @min-[72rem]:text-8xl"
              : "font-semibold tracking-tight",
          )}
        >
          {stat.value}
        </p>
        <p className={cn("m-0 text-sm leading-normal", responsive && "font-medium")}>
          {stat.label}
        </p>
      </div>
      {stat.description && (
        <p
          className={cn(
            "m-0 text-sm text-muted-foreground",
            responsive &&
              "max-w-[15.3125rem] py-[0.625rem] text-[15px] leading-[1.6] text-foreground @min-[48rem]:pt-[var(--spacing-md)] @min-[48rem]:pb-[var(--spacing-lg)] @min-[48rem]:text-lg @min-[48rem]:leading-[1.6]",
          )}
        >
          {stat.description}
        </p>
      )}
      {stat.caption && (
        <p
          className={cn(
            "m-0 font-mono text-[10px] tracking-wide text-muted-foreground uppercase",
            responsive && "text-[9px] leading-normal tracking-[0.12em]",
          )}
        >
          {stat.caption}
        </p>
      )}
    </div>
  );
}
