import type { ComponentProps } from "react";

import { cn } from "cn";

export type SectionNavigatorItemState = "default" | "active" | "preview" | "focus";

export type SectionNavigatorItemProps = ComponentProps<"a"> & {
  /** Anchor or route of the section, passed in by the app. */
  href: string;
  /** `active` marks the section in view with aria-current. */
  state?: SectionNavigatorItemState;
};

/** One link to a section of the page, marked when it is the section in view. */
export function SectionNavigatorItem({
  className,
  href,
  state = "default",
  children,
  ...props
}: SectionNavigatorItemProps) {
  const active = state === "active";
  return (
    <li className="list-none">
      <a
        aria-current={active ? "location" : undefined}
        className={cn(
          "flex min-h-8 items-center gap-2 rounded-md px-2 py-1.5 text-sm no-underline outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
          active
            ? "bg-primary/10 font-medium text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
          state === "preview" && "bg-muted text-foreground",
          state === "focus" && "text-foreground ring-2 ring-ring",
          className,
        )}
        data-slot="section-navigator-item"
        data-state={state}
        href={href}
        {...props}
      >
        {children}
      </a>
    </li>
  );
}
