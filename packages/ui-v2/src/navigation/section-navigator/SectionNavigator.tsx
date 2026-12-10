import type { ComponentProps } from "react";

import { cn } from "cn";

export type SectionNavigatorProps = Omit<ComponentProps<"nav">, "title"> & {
  /** Heading of the section list. It also names the navigation landmark. */
  title: string;
  description?: string;
  /** `preview` lifts the navigator with a soft surface, for a floating or peeking view. */
  state?: "default" | "preview";
};

/** A titled list of SectionNavigatorItem links for jumping between parts of a page. */
export function SectionNavigator({
  className,
  title,
  description,
  state = "default",
  children,
  ...props
}: SectionNavigatorProps) {
  return (
    <nav
      aria-label={title}
      className={cn(
        "flex flex-col gap-(--spacing-sm) rounded-lg border border-border bg-card p-(--spacing-sm) text-card-foreground",
        state === "preview" && "shadow-sm",
        className,
      )}
      data-slot="section-navigator"
      data-state={state}
      {...props}
    >
      <div className="flex flex-col gap-0.5 px-2 pt-1">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </nav>
  );
}
