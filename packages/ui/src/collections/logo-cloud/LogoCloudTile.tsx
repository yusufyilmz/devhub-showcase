import type { ComponentProps } from "react";

import { cn } from "../../theme/cn";

export type LogoCloudTileProps = ComponentProps<"li"> & {
  /** Optional link to the client or partner site. */
  href?: string;
};

/** One logo on a card. Pass a text name or an image as children. */
export function LogoCloudTile({ children, className, href, ...props }: LogoCloudTileProps) {
  const content = (
    <span className="flex h-full w-full items-center justify-center text-center font-semibold text-foreground">
      {children}
    </span>
  );

  return (
    <li
      className={cn(
        "flex min-h-18 min-w-0 wrap-anywhere text-center items-center justify-center rounded-2xl border border-border bg-card p-sm text-xl shadow-sm",
        className,
      )}
      data-slot="logo-cloud-tile"
      {...props}
    >
      {href ? (
        <a
          className="flex h-full w-full items-center justify-center rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href={href}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}
