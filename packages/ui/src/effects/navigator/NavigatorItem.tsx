import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

export type NavigatorItemState = "default" | "active" | "preview" | "focus";

export type NavigatorItemProps = ComponentProps<"a"> & {
  /** Anchor or route of the entry, passed in by the app. */
  href: string;
  /** `active` marks the entry in view with aria-current. */
  state?: NavigatorItemState;
};

/** One text link in a list of places on a page, marked when it is the one in view. */
export function NavigatorItem({
  className,
  href,
  state = "default",
  children,
  ...props
}: NavigatorItemProps) {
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
        data-slot="navigator-item"
        data-state={state}
        href={href}
        {...props}
      >
        {children}
      </a>
    </li>
  );
}
