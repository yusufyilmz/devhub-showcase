import type { ElementType, ReactNode } from "react";

import type { HeaderProps } from "./Header";

export type PageHeaderLink = {
  href: string;
  label: string;
  /**
   * Marks the current page. Pass `true` or `false` on every link to decide it in the app, such as
   * for query strings or client navigation. Leave it out to follow the path or section in view.
   */
  current?: boolean;
};

export type PageHeaderMenuGroup = {
  /** Heading above the links and the name of their navigation. */
  label?: string;
  links: readonly PageHeaderLink[];
};

export type PageHeaderProps = Pick<HeaderProps, "actions" | "context" | "search" | "settings"> & {
  /** The app's logo or name, usually a link to its home. */
  brand: ReactNode;
  /** Destinations in the bar on wide screens. */
  links?: readonly PageHeaderLink[];
  /** Destinations in the compact menu. Defaults to `links` as one group. */
  menuGroups?: readonly PageHeaderMenuGroup[];
  /** Content after the bar's links, such as one highlighted link. Add it to `menuGroups` too. */
  navigationEnd?: ReactNode;
  /** Names the navigation and titles the compact menu. */
  navigationLabel: string;
  /** Accessible name of the menu button. */
  menuLabel: string;
  /** Accessible name of the button that closes the menu. */
  closeLabel?: string;
  /** Link component the app passes in, such as a router link. Defaults to a plain anchor. */
  linkAs?: ElementType;
  /** Classes for the sticky frame, such as a page width. */
  className?: string;
  /** Classes for the bar inside the frame, such as a surface. */
  barClassName?: string;
};
