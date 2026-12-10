import { Children, type ComponentProps, type ReactNode } from "react";

import { cn } from "cn";

export type PublishedSourcesProps = Omit<ComponentProps<"nav">, "children"> & {
  /** Accessible name of the rail. */
  label?: string;
  /** Linked source buttons, such as outline StudioButtons to published portfolio pages. */
  children?: ReactNode;
};

/**
 * A horizontal rail of links to the published pages an answer was based on. Pass only real,
 * published links. The rail renders nothing when there are no links.
 */
export function PublishedSources({
  label = "Published sources",
  children,
  className,
  ...props
}: PublishedSourcesProps) {
  if (Children.count(children) === 0) return null;

  return (
    <nav
      aria-label={label}
      className={cn("flex max-w-full flex-wrap items-center gap-2", className)}
      data-slot="published-sources"
      {...props}
    >
      {children}
    </nav>
  );
}
