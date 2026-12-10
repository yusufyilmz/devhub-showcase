import { cn } from "cn";

import { Eyebrow } from "../eyebrow";
import { pageHeadingTitleStyles } from "./styles";
import type { PageHeadingProps } from "./types";

export function PageHeading({
  role = "standard",
  heading,
  breadcrumb,
  actions,
  children,
  className,
}: PageHeadingProps) {
  const centered = role === "centered-page";
  const marketing = role === "cinematic" || role === "landing";
  const Heading = `h${heading?.level ?? 2}` as const;

  return (
    <header
      className={cn("@container grid w-full min-w-0 gap-md text-foreground", className)}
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
            "grid min-w-0 gap-xs",
            centered && "justify-items-center text-center",
            marketing && "gap-sm",
          )}
        >
          {heading.eyebrow &&
            (marketing ? (
              <Eyebrow>{heading.eyebrow}</Eyebrow>
            ) : (
              <p className="text-xs leading-normal text-muted-foreground wrap-anywhere">
                {heading.eyebrow}
              </p>
            ))}
          <Heading
            className={cn(
              "font-semibold tracking-tight text-balance wrap-anywhere",
              pageHeadingTitleStyles[role],
            )}
          >
            {heading.title}
            {heading.accent && <span className="block text-primary">{heading.accent}</span>}
          </Heading>
          {heading.description && (
            <p
              className={cn(
                "max-w-prose text-sm leading-normal text-muted-foreground wrap-anywhere",
                centered && "@min-[36rem]:text-base",
                role === "landing" && "leading-relaxed",
              )}
            >
              {heading.description}
            </p>
          )}
        </div>
      )}
      {children}
      {actions && (
        <div
          className={cn(
            "flex min-w-0 flex-wrap items-center gap-s",
            centered && "justify-center",
            marketing && "flex-col items-start @min-[36rem]:flex-row @min-[36rem]:items-center",
          )}
        >
          {actions}
        </div>
      )}
    </header>
  );
}
