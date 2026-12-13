import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { NavigationMenuLink } from "./navigation-menu";

export type NavigationMenuDestinationProps = Omit<
  ComponentProps<typeof NavigationMenuLink>,
  "title"
> & {
  description?: string;
  icon?: ReactNode;
  presentation?: "prominent" | "quiet";
  title: string;
};

/** Icon + title + description link used inside a navigation panel. */
export function NavigationMenuDestination({
  className,
  description,
  icon,
  presentation = "prominent",
  title,
  ...props
}: NavigationMenuDestinationProps) {
  const prominent = presentation === "prominent";
  return (
    <NavigationMenuLink
      className={cn(
        "flex-row items-center rounded-lg px-(--spacing-sm) py-(--spacing-s) focus-visible:border-2 focus-visible:border-ring",
        prominent ? "min-h-20 gap-(--spacing-md)" : "min-h-18 gap-(--spacing-sm)",
        className,
      )}
      data-presentation={presentation}
      data-slot="navigation-menu-destination"
      {...props}
    >
      {icon ? (
        prominent ? (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted [&_svg:not([class*='size-'])]:size-6">
            {icon}
          </span>
        ) : (
          <span className="flex shrink-0 [&_svg:not([class*='size-'])]:size-5">{icon}</span>
        )
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
        <span className="text-base leading-[1.4] font-medium text-popover-foreground">{title}</span>
        {description ? <span className="text-sm text-muted-foreground">{description}</span> : null}
      </span>
    </NavigationMenuLink>
  );
}

export type NavigationMenuPanelGroup = {
  heading: string;
  items: (NavigationMenuDestinationProps & { id: string })[];
  presentation?: "prominent" | "quiet";
};

export type NavigationMenuPanelProps = {
  className?: string;
  /** Optional right column, e.g. a featured card. */
  featured?: ReactNode;
  groups: NavigationMenuPanelGroup[];
};

/** Multi-column desktop NavigationMenuContent composition with an optional featured column. */
export function NavigationMenuPanel({ className, featured, groups }: NavigationMenuPanelProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-(--spacing-lg) rounded-2xl border border-border bg-popover p-(--spacing-lg) text-popover-foreground shadow-lg",
        className,
      )}
      data-slot="navigation-menu-panel"
    >
      {groups.map((group, index) => (
        <div
          className={cn(
            "flex min-w-0 flex-col gap-(--spacing-md)",
            index === 0 ? "w-80" : "w-68 border-l border-border/60 pl-(--spacing-lg)",
          )}
          key={group.heading}
        >
          <p className="px-(--spacing-sm) text-xs font-medium tracking-[0.1em] text-muted-foreground uppercase">
            {group.heading}
          </p>
          <div className="flex flex-col gap-(--spacing-s)">
            {group.items.map(({ id, ...item }) => (
              <NavigationMenuDestination key={id} presentation={group.presentation} {...item} />
            ))}
          </div>
        </div>
      ))}
      {featured ? <div className="w-68 shrink-0 self-stretch">{featured}</div> : null}
    </div>
  );
}
