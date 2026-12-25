import type { LinkProps as NextLinkProps } from "next/link";
import type { ComponentProps } from "react";

import type { LucideIcon } from "lucide-react";

export type LinkVariant = "default" | "muted" | "plain";

export type LinkProps = ComponentProps<"a"> &
  Pick<NextLinkProps, "prefetch" | "replace" | "scroll"> & {
    href: string;
    /** Use plain for standalone navigation and an underlined variant in running text. */
    variant?: LinkVariant;
    /** Decorative icon before the label, sized to the text. */
    icon?: LucideIcon;
    /** Add a decorative arrow to an external destination. */
    showExternalIcon?: boolean;
  };
