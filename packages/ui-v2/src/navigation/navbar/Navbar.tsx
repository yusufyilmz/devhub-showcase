import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type NavbarViewport = "desktop" | "tablet" | "mobile";

export type NavbarProps = Omit<ComponentProps<"header">, "children"> & {
  /** Brand slot, usually the Brand component. */
  brand: ReactNode;
  /** Menu slot: a NavigationMenu or MenuItems. Hidden on mobile. */
  children?: ReactNode;
  /** Actions slot for switches, search or a profile control. Hidden on tablet. */
  actions?: ReactNode;
  /** Mobile menu slot, usually MobileMenu. Shown on tablet and mobile. */
  mobileMenu?: ReactNode;
  /** The layout to render. Desktop keeps the full menu; mobile keeps only actions and the menu. */
  viewport?: NavbarViewport;
};

/**
 * The site's top bar. It lays out the brand, the menu and the actions for one viewport, and
 * swaps the full menu for a MobileMenu on smaller screens.
 */
export function Navbar({
  brand,
  children,
  actions,
  mobileMenu,
  viewport = "desktop",
  className,
  ...props
}: NavbarProps) {
  const showMenu = viewport !== "mobile";
  const showActions = viewport !== "tablet";
  const showMobileMenu = viewport !== "desktop";

  return (
    <header
      className={cn(
        "flex w-full items-center gap-4 border-b border-border bg-background",
        viewport === "mobile" ? "h-[68px] px-4" : "h-[78px] px-6",
        className,
      )}
      data-slot="navbar"
      data-viewport={viewport}
      {...props}
    >
      <div className="flex shrink-0 items-center">{brand}</div>
      {showMenu ? (
        <div className="flex min-w-0 flex-1 items-center justify-center">{children}</div>
      ) : (
        <div className="flex-1" />
      )}
      <div className="flex shrink-0 items-center gap-2">
        {showActions ? actions : null}
        {showMobileMenu ? mobileMenu : null}
      </div>
    </header>
  );
}
