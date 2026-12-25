import type { ComponentProps } from "react";

import { BrandMark } from "../../icons/BrandMark";
import { cn } from "../../styles/cn";

export type BrandKind = "platform" | "portfolio" | "mark";

export type BrandProps = Omit<ComponentProps<"a">, "children"> & {
  /** `platform` shows the glyph and wordmark, `portfolio` shows initials, `mark` shows the glyph only. */
  kind?: BrandKind;
  /** Wordmark text for `platform`. For `mark` it is the accessible name. */
  label?: string;
  /** Initials shown for `portfolio`, such as "YY.". */
  initials?: string;
  /** Destination of the brand link, passed in by the app. */
  href: string;
};

/** Link the product or a portfolio to its home with a glyph, wordmark or initials. */
export function Brand({
  className,
  kind = "platform",
  label = "mystudio.",
  initials = "",
  href,
  ...props
}: BrandProps) {
  return (
    <a
      aria-label={kind === "portfolio" ? undefined : label}
      className={cn(
        "inline-flex min-w-0 shrink-0 items-center gap-2.5 rounded-md text-foreground no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      data-kind={kind}
      data-slot="brand"
      href={href}
      {...props}
    >
      {kind !== "portfolio" ? <BrandMark className="size-8 shrink-0 text-primary" /> : null}
      {kind === "platform" ? (
        <span className="truncate text-[length:calc(1.1875rem*var(--text-scale))] leading-none font-semibold tracking-tighter text-foreground">
          {label === "mystudio." ? (
            <>
              mydev<span className="font-normal">studio</span>
              <b className="text-primary">.</b>
            </>
          ) : (
            label
          )}
        </span>
      ) : null}
      {kind === "portfolio" ? (
        <span className="truncate text-[length:calc(2rem*var(--text-scale))] leading-none font-bold tracking-tight text-foreground">
          {initials}
        </span>
      ) : null}
    </a>
  );
}
