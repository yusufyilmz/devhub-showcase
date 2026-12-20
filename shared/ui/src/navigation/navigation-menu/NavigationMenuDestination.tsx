"use client";

import type { ComponentProps, ElementType, ReactNode } from "react";

import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";

export type NavigationMenuDestinationProps = Omit<ComponentProps<"a">, "title"> & {
  /** Destination name, such as "Templates". */
  title: ReactNode;
  /** One line that says what the destination holds. */
  description?: ReactNode;
  /** Icon shown before the title. `prominent` puts it on a tile; `quiet` shows it bare. */
  icon?: ReactNode;
  presentation?: "prominent" | "quiet";
  href: string;
  /** Link component the host passes in, such as a router link. Defaults to a plain anchor. */
  linkAs?: ElementType;
};

/** A link inside a NavigationMenuPanel, with an optional icon and a one-line description. */
export function NavigationMenuDestination({
  title,
  description,
  icon,
  presentation = "prominent",
  href,
  linkAs,
  className,
  ...props
}: NavigationMenuDestinationProps) {
  const Link: ElementType = linkAs ?? "a";
  const prominent = presentation === "prominent";

  return (
    <NavigationMenuPrimitive.Link asChild>
      <Link
        className={cn(
          "group flex min-w-0 items-center rounded-lg px-s py-s sm:px-sm text-left transition-colors motion-duration-fast hover:bg-accent focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring",
          prominent ? "min-h-20 gap-s sm:gap-md" : "min-h-18 gap-s sm:gap-sm",
          className,
        )}
        data-presentation={presentation}
        data-slot="navigation-menu-destination"
        href={href}
        {...props}
      >
        {icon ? (
          <span
            aria-hidden="true"
            className={cn(
              "grid shrink-0 place-items-center text-muted-foreground [&_svg]:size-5",
              prominent && "size-10 rounded-lg bg-muted [&_svg]:size-6",
            )}
          >
            {icon}
          </span>
        ) : null}
        <span className="flex min-w-0 flex-col gap-xs wrap-anywhere">
          <span className="text-base leading-6 font-medium text-foreground">{title}</span>
          {description ? (
            <span className="text-sm leading-5 text-muted-foreground">{description}</span>
          ) : null}
        </span>
      </Link>
    </NavigationMenuPrimitive.Link>
  );
}
