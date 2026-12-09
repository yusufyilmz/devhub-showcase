import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "cn";
import type { LucideIcon } from "lucide-react";

import { DecorativeIcon } from "../../components/decorative-icon";

export const headerLinkClassName =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold text-muted-foreground motion-safe:transition-colors duration-theme ease-theme hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&[aria-current]]:bg-secondary [&[aria-current]]:text-secondary-foreground";

export function HeaderLink({
  children,
  className,
  icon,
  ...props
}: ComponentProps<typeof Link> & { icon?: LucideIcon }) {
  return (
    <Link className={cn(headerLinkClassName, className)} {...props}>
      {icon && <DecorativeIcon icon={icon} size={20} />}
      {children}
    </Link>
  );
}
