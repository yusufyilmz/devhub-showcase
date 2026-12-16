import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { barSurfaceClass } from "./surface";

export type HeaderContext = "public" | "studio" | "portfolio";
export type HeaderViewport = "desktop" | "tablet" | "mobile" | "compact";

export interface HeaderProps extends ComponentProps<"header"> {
  /** Account and utility controls at the end of the bar, such as theme customisation or sign in. */
  actions?: ReactNode;
  /** Context of the bar. Studio is taller and keeps more room for its tools. */
  context?: HeaderContext;
  /** Brand, or the navigation trigger and brand on narrow screens. */
  leading?: ReactNode;
  /** Primary navigation. Leave it out on narrow screens and move it into a menu. */
  navigation?: ReactNode;
  /** Optional search field, shown beside the navigation. */
  search?: ReactNode;
  /**
   * Appearance and language controls at the very end. On desktop a thin rule separates them
   * from the actions.
   */
  settings?: ReactNode;
  /** Screen class. Compact is for very narrow screens. */
  viewport?: HeaderViewport;
}

const contextDesktopClasses = {
  portfolio: "min-h-14 px-md py-s",
  public: "min-h-14 ps-(--spacing-md) pe-(--spacing-s) py-xs",
  studio: "min-h-16 ps-(--spacing-lg) pe-(--spacing-sm) py-s",
} satisfies Record<HeaderContext, string>;

const viewportClasses = {
  compact: "min-h-[3.75rem] px-xs py-xs",
  desktop: "",
  mobile: "min-h-[3.75rem] px-s py-xs",
  tablet: "min-h-14 px-md py-s",
} satisfies Record<HeaderViewport, string>;

/**
 * Top bar for a page or Studio. It arranges slots but does not own navigation, search or account
 * behaviour, so each app supplies its own controls.
 */
export function Header({
  actions,
  className,
  context = "public",
  leading,
  navigation,
  search,
  settings,
  viewport = "desktop",
  ...props
}: HeaderProps) {
  const desktop = viewport === "desktop";
  // With centred navigation, both ends take the same share so the links sit in the middle.
  const centred = (desktop || viewport === "tablet") && Boolean(navigation) && !search;
  const end = actions || settings;
  return (
    <header
      {...props}
      className={cn(
        "flex min-w-0 items-center gap-s",
        barSurfaceClass,
        desktop ? contextDesktopClasses[context] : viewportClasses[viewport],
        className,
      )}
      data-context={context}
      data-material="floating"
      data-viewport={viewport}
    >
      {leading && (
        <div className={cn("flex min-w-0 items-center gap-xs", centred ? "flex-1" : "shrink-0")}>
          {leading}
        </div>
      )}
      {navigation && (
        <div className={cn("flex min-w-0 items-center gap-xs", !centred && "flex-1")}>
          {navigation}
        </div>
      )}
      {search && <div className="min-w-0 flex-1 max-w-80">{search}</div>}
      {end && (
        <div
          className={cn(
            "ms-auto flex min-w-0 items-center justify-end gap-s",
            centred ? "flex-1" : "shrink-0",
          )}
        >
          {actions}
          {actions && settings && desktop && (
            <span
              aria-hidden="true"
              className="h-5 w-px shrink-0 bg-border"
              data-slot="separator"
            />
          )}
          {settings}
        </div>
      )}
    </header>
  );
}
