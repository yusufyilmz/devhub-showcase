import { cn } from "../../styles/cn";
import { Eyebrow } from "../../typography/eyebrow";
import { headingTextEffect, textEffectClass } from "../../typography/heading-styles";
import { Typography } from "../../typography/typography";
import {
  landingEyebrowClass,
  responsiveSectionHeadingSizes,
  sectionHeadingAccentStyles,
  sectionHeadingSizes,
} from "./styles";
import type { SectionHeadingLevel, SectionHeadingProps } from "./types";

const headingTags: Record<SectionHeadingLevel, "h1" | "h2" | "h3"> = { 1: "h1", 2: "h2", 3: "h3" };

/** Give a section a semantic heading with optional supporting content. */
export function SectionHeading(props: SectionHeadingProps) {
  return props.variant === "landing" ? <LandingHeading {...props} /> : <FrameHeading {...props} />;
}

/** Marketing-page intro. `responsive` puts the description in a second column. */
function LandingHeading({
  id,
  eyebrow,
  title,
  description,
  level,
  layout = "standalone",
  accent,
  actions,
  className,
}: SectionHeadingProps) {
  const Heading = headingTags[level];
  const split = layout === "responsive";
  const intro = (
    <>
      {eyebrow && <Eyebrow className={landingEyebrowClass}>{eyebrow}</Eyebrow>}
      <Heading
        className={cn("mt-[17px] mb-[20px]", sectionHeadingSizes.landing)}
        data-heading-variant="landing"
        id={id}
      >
        {title}
        {accent && (
          <>
            <br />
            <span className={sectionHeadingAccentStyles.landing}>{accent}</span>
          </>
        )}
      </Heading>
    </>
  );
  return (
    <div
      className={cn(split && "grid items-end gap-md md:grid-cols-[3fr_2fr]", className)}
      data-heading-layout={layout}
    >
      {split ? <div>{intro}</div> : intro}
      {description && (
        <p className="max-w-[510px] text-[14px] leading-[1.9] text-muted-foreground max-[761px]:text-[13px]">
          {description}
        </p>
      )}
      {actions && <div className="flex flex-wrap items-center gap-s">{actions}</div>}
    </div>
  );
}

function FrameHeading({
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
  textEffect = "none",
  className,
}: SectionHeadingProps) {
  const Heading = headingTags[level];
  const editorial = variant === "library" || variant === "library-stat";
  const responsiveStat = layout === "responsive" && variant === "library-stat";
  const splitStat = responsiveStat && Boolean(stat);
  const editorialColumn = editorial && layout === "responsive";
  const painted = headingTextEffect(textEffect);
  // With an accent line, only that line is painted.
  const titleEffect = accent ? undefined : painted;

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
        <div className={editorialColumn ? "grid min-w-0 gap-[1.0625rem]" : "contents"}>
          {eyebrow && <HeadingEyebrow editorial={editorial}>{eyebrow}</HeadingEyebrow>}
          <div className={editorialColumn ? "contents" : "grid min-w-0 gap-sm"}>
            <Heading
              className={cn(
                "m-0 text-balance font-semibold tracking-tight wrap-anywhere",
                layout === "responsive"
                  ? responsiveSectionHeadingSizes[variant]
                  : sectionHeadingSizes[variant],
                titleEffect && textEffectClass,
              )}
              {...titleEffect}
              data-heading-variant={variant}
              id={id}
            >
              {title}
              {accent && (
                <>
                  {" "}
                  <span
                    className={cn(
                      "block",
                      sectionHeadingAccentStyles[variant],
                      painted && textEffectClass,
                    )}
                    {...painted}
                  >
                    {accent}
                  </span>
                </>
              )}
            </Heading>
            {description && (
              <Typography
                as="p"
                className={cn(
                  "m-0 max-w-prose text-pretty text-muted-foreground wrap-anywhere",
                  editorialColumn &&
                    "max-w-[31.875rem] text-[13px] leading-[1.9] @min-[33rem]:text-sm @min-[33rem]:leading-[1.9]",
                  responsiveStat && "pt-[3px]",
                )}
                variant="inherit"
              >
                {description}
              </Typography>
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
}: {
  children: SectionHeadingProps["eyebrow"];
  editorial: boolean;
}) {
  return (
    <Eyebrow
      className={cn(
        "text-muted-foreground normal-case wrap-anywhere",
        editorial
          ? "text-[10px] leading-[1.6] tracking-[0.13em]"
          : "font-sans text-sm leading-normal tracking-normal",
      )}
    >
      {children}
    </Eyebrow>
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
        <Typography
          as="p"
          className={cn(
            "m-0 text-[4rem] leading-none tabular-nums text-primary",
            responsive
              ? "font-medium tracking-[-0.07em] @min-[48rem]:text-7xl @min-[72rem]:text-8xl"
              : "font-semibold tracking-tight",
          )}
          variant="inherit"
        >
          {stat.value}
        </Typography>
        <Typography
          as="p"
          className={cn("m-0 text-sm leading-normal", responsive && "font-medium")}
          variant="inherit"
        >
          {stat.label}
        </Typography>
      </div>
      {stat.description && (
        <Typography
          as="p"
          className={cn(
            "m-0 text-sm text-muted-foreground",
            responsive &&
              "max-w-[15.3125rem] py-[0.625rem] text-[15px] leading-[1.6] text-foreground @min-[48rem]:pt-md @min-[48rem]:pb-lg @min-[48rem]:text-lg @min-[48rem]:leading-[1.6]",
          )}
          variant="inherit"
        >
          {stat.description}
        </Typography>
      )}
      {stat.caption && (
        <Typography
          as="p"
          className={cn(
            "m-0 font-mono text-[10px] tracking-wide text-muted-foreground uppercase",
            responsive && "text-[9px] leading-normal tracking-[0.12em]",
          )}
          variant="inherit"
        >
          {stat.caption}
        </Typography>
      )}
    </div>
  );
}
