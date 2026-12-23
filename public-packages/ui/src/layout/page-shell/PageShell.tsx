import type { CSSProperties, ReactNode } from "react";

import { cn } from "../../styles/cn";
import { Background } from "../background/Background";
import type { BackgroundProps } from "../background/types";

export type PageShellProps = {
  /** Theme selectors such as `data-theme` and `data-accent`. Undefined values are left out. */
  attributes?: Record<`data-${string}`, string | undefined>;
  /** Any `Background` settings, drawn fixed behind the page. None is drawn when omitted. */
  background?: BackgroundProps;
  bodyClassName?: string;
  /**
   * Trusted script that runs before first paint, typically to restore a saved theme.
   * Escape any data you put inside it.
   */
  bootScript?: string;
  /** The page, wrapped in the host's providers. */
  children: ReactNode;
  /** Classes for `html`, such as font variables. */
  className?: string;
  /** Render a scoped `div` for Storybook and other hosts that already own `html` and `body`. */
  embed?: boolean;
  lang: string;
  mode?: "light" | "dark";
  structuredData?: unknown;
  style?: CSSProperties & Record<`--${string}`, string>;
};

/** The document frame. The host supplies its theme values, scripts and providers. */
export function PageShell({
  attributes,
  background,
  bodyClassName,
  bootScript,
  children,
  className,
  embed = false,
  lang,
  mode = "light",
  structuredData,
  style,
}: PageShellProps) {
  const classes = [className, mode === "dark" && "dark"].filter(Boolean);
  const frame = { ...attributes, "data-mode": mode, lang, style };
  const backdrop = background ? (
    <Background
      aria-hidden="true"
      data-page-background=""
      radius="none"
      {...background}
      className={cn("pointer-events-none fixed! inset-0 -z-10", background.className)}
    />
  ) : null;

  if (embed) {
    const embedded = [...classes, bodyClassName, backdrop && "relative isolate"];
    return (
      <div {...frame} className={embedded.filter(Boolean).join(" ") || undefined}>
        {backdrop}
        {children}
      </div>
    );
  }

  return (
    <html {...frame} className={classes.join(" ") || undefined} suppressHydrationWarning>
      <body className={bodyClassName}>
        {bootScript ? <script>{bootScript}</script> : null}
        {structuredData ? (
          <script type="application/ld+json">
            {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
          </script>
        ) : null}
        {backdrop}
        {children}
      </body>
    </html>
  );
}
