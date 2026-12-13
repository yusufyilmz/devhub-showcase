import type { LinkProps as NextLinkProps } from "next/link";
import type { ComponentProps } from "react";

export type LinkVariant = "default" | "muted" | "plain";

export type LinkProps = ComponentProps<"a"> &
  Pick<NextLinkProps, "prefetch" | "replace" | "scroll"> & {
    href: string;
    /** Use plain for standalone navigation and an underlined variant in running text. */
    variant?: LinkVariant;
    /** Add a decorative arrow to an external destination. */
    showExternalIcon?: boolean;
  };
