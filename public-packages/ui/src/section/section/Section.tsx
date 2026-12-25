import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../styles/cn";

export type SectionLayout = "contained" | "compact" | "reading" | "bleed" | "landing" | "custom";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Optional decorative layer behind the section content. */
  background?: ReactNode;
  children?: ReactNode;
  /** Optional foreground media rendered between the header and the body. */
  cover?: ReactNode;
  /** Usually a SectionFooter. Rendered after the content. */
  footer?: ReactNode;
  /** Usually a SectionHeader. Rendered before the content. */
  header?: ReactNode;
  /** Page width and spacing preset. Use `custom` when the template supplies both. */
  layout?: SectionLayout;
}

const layoutClasses = {
  bleed: "w-full gap-2xl p-3xl",
  compact: "w-full gap-lg px-lg py-xl",
  contained: "mx-auto w-full max-w-[75rem] gap-xl p-2xl",
  custom: "",
  // Set `--landing-width` on an ancestor to change the widest column.
  landing:
    "mx-auto pb-[5rem] w-[min(var(--landing-width,1200px),calc(100%-80px))] max-[1001px]:w-[calc(100%-52px)] max-[761px]:w-[calc(100%-40px)] max-[381px]:w-[calc(100%-32px)]",
  reading: "mx-auto w-full max-w-[47.5rem] gap-xl px-xl py-(--spacing-2xl)",
} satisfies Record<SectionLayout, string>;

/**
 * Page section frame. It owns the outer width, spacing and background.
 * Use `<section aria-labelledby>` with the heading id for landmark navigation.
 */
export function Section({
  background,
  children,
  className,
  cover,
  footer,
  header,
  layout = "contained",
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={
        layout === "custom" && !background
          ? className
          : cn(
              "relative isolate",
              layout !== "custom" && "flex min-w-0 flex-col",
              layoutClasses[layout],
              className,
            )
      }
      data-layout={layout}
    >
      {background && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        >
          {background}
        </div>
      )}
      {header}
      {cover}
      {children}
      {footer}
    </section>
  );
}
