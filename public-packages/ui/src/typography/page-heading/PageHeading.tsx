import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { Eyebrow } from "../eyebrow";
import { headingTextEffect, textEffectClass } from "../heading-styles";
import {
  pageHeadingAccentStyles,
  pageHeadingGaps,
  pageHeadingIntroGaps,
  pageHeadingTitleStyles,
} from "./styles";
import type { PageHeadingProps } from "./types";

/** Introduce a page with responsive copy, breadcrumbs and actions. */
export function PageHeading({
  role = "standard",
  heading,
  breadcrumb,
  actions,
  children,
  className,
  textEffect = "none",
}: PageHeadingProps) {
  const centered = role === "centered-page";
  const marketing = role === "cinematic" || role === "landing";
  const Heading = `h${heading?.level ?? 2}` as const;
  const painted = headingTextEffect(textEffect);
  // With an accent line, only that line is painted.
  const titleEffect = heading?.accent ? undefined : painted;

  return (
    <header
      className={cn(
        "@container grid w-full min-w-0 text-foreground",
        pageHeadingGaps[role],
        className,
      )}
      data-page-heading={role}
    >
      {breadcrumb && (
        <div className="min-w-0 text-sm leading-normal text-muted-foreground wrap-anywhere">
          {breadcrumb}
        </div>
      )}
      {role !== "off" && heading && (
        <div
          className={cn(
            "grid min-w-0",
            pageHeadingIntroGaps[role],
            centered && "justify-items-center text-center",
          )}
        >
          {heading.eyebrow && (
            <Eyebrow
              className={cn(
                "text-muted-foreground wrap-anywhere",
                marketing
                  ? "text-[10px] leading-[1.6] tracking-[0.13em]"
                  : "font-sans text-xs leading-normal font-normal tracking-normal normal-case",
              )}
            >
              {heading.eyebrow}
            </Eyebrow>
          )}
          <Heading
            className={cn(
              "font-semibold tracking-tight text-balance wrap-anywhere",
              pageHeadingTitleStyles[role],
              titleEffect && textEffectClass,
            )}
            {...titleEffect}
          >
            {heading.title}
            {heading.accent && (
              <span
                className={cn(
                  "block",
                  pageHeadingAccentStyles[role],
                  painted && textEffectClass,
                  centered && "mx-auto",
                )}
                {...painted}
              >
                {heading.accent}
              </span>
            )}
          </Heading>
          {heading.description && (
            <Typography
              as="p"
              className={cn(
                "max-w-prose text-sm leading-normal text-muted-foreground wrap-anywhere",
                centered && "leading-[1.625] @min-[36rem]:text-base @min-[36rem]:leading-[1.625]",
                role === "landing" &&
                  "max-w-[26.25rem] leading-[1.9] @min-[27rem]:text-[0.9375rem] @min-[27rem]:leading-[1.9]",
              )}
              variant="inherit"
            >
              {heading.description}
            </Typography>
          )}
        </div>
      )}
      {children}
      {actions && (
        <div
          className={cn(
            "flex min-w-0 flex-wrap items-center gap-s",
            centered && "justify-center",
            marketing && "gap-x-[1.625rem] gap-y-(--spacing-sm)",
          )}
        >
          {actions}
        </div>
      )}
    </header>
  );
}
