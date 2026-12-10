import type { ComponentProps } from "react";

import { cn } from "cn";
import { Code } from "lucide-react";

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
  label = "mydevstudio.",
  initials = "",
  href,
  ...props
}: BrandProps) {
  return (
    <a
      aria-label={kind === "mark" ? label : undefined}
      className={cn(
        "inline-flex min-w-0 shrink-0 items-center gap-2 rounded-md text-foreground no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      data-kind={kind}
      data-slot="brand"
      href={href}
      {...props}
    >
      {kind !== "portfolio" ? (
        <span
          aria-hidden="true"
          className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-md"
        >
          <span className="absolute inset-0 rounded-md bg-primary/10" />
          <Code className="relative size-4 text-primary" strokeWidth={2.5} />
        </span>
      ) : null}
      {kind === "platform" ? (
        <span className="truncate text-base font-semibold text-foreground">{label}</span>
      ) : null}
      {kind === "portfolio" ? (
        <span className="truncate text-base font-semibold text-foreground">{initials}</span>
      ) : null}
    </a>
  );
}
