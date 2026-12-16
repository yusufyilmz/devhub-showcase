import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import {
  type MenuItemDensity,
  type MenuItemPresentation,
  menuRowClass,
  menuRowFocusClass,
  menuShortcutClass,
} from "../menu-styles";

export type MenuItemState = "default" | "hover" | "focus" | "disabled" | "destructive";

type MenuItemCommon = {
  /** Glyph shown before the label, usually a Lucide icon. */
  icon?: ReactNode;
  /** Hides the icon even when one is given. */
  showIcon?: boolean;
  /** Visual state. Hover and focus also apply through the pointer and keyboard. */
  state?: MenuItemState;
  density?: MenuItemDensity;
  presentation?: MenuItemPresentation;
  /** Keyboard shortcut shown for reference. It does not register a binding. */
  shortcut?: ReactNode;
  /** Optional trailing glyph, such as a chevron. */
  endIcon?: ReactNode;
};

export type MenuItemProps =
  | (ComponentProps<"a"> & MenuItemCommon & { href: string })
  | (ComponentProps<"button"> & MenuItemCommon & { href?: undefined });

const stateClass: Record<MenuItemState, string> = {
  default: "hover:bg-muted focus-visible:bg-muted",
  destructive:
    "text-destructive-text hover:bg-destructive/10 focus-visible:bg-destructive/10 [&_svg]:text-destructive-text",
  disabled: "pointer-events-none cursor-not-allowed text-muted-foreground opacity-50",
  focus: "bg-muted ring-2 ring-inset ring-ring",
  hover: "bg-muted",
};

/** A styled native action or destination. Menu controllers retain their own interactive items. */
export function MenuItem(props: MenuItemProps) {
  const {
    icon,
    showIcon = true,
    state = "default",
    density = "compact",
    presentation = "standard",
    shortcut,
    endIcon,
    className,
    children,
    ...rest
  } = props;
  const classes = cn(
    menuRowClass(presentation, density),
    menuRowFocusClass,
    "w-full cursor-pointer text-left no-underline transition-colors motion-duration-fast disabled:pointer-events-none disabled:opacity-50",
    stateClass[state],
    className,
  );
  const content = (
    <>
      {showIcon && icon ? (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center",
            presentation === "rounded" ? "size-[17px]" : "size-4",
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      {shortcut ? <span className={menuShortcutClass}>{shortcut}</span> : null}
      {endIcon ? (
        <span aria-hidden="true" className="shrink-0">
          {endIcon}
        </span>
      ) : null}
    </>
  );

  if (props.href !== undefined) {
    const { href, ...anchor } = rest as ComponentProps<"a"> & { href: string };
    // A link cannot be disabled, so it loses its destination, handler and place in the tab order.
    const disabled = state === "disabled";
    return (
      <a
        className={classes}
        data-slot="menu-item"
        data-state={state}
        href={href}
        {...anchor}
        {...(disabled && {
          "aria-disabled": true,
          href: undefined,
          onClick: undefined,
          role: "link",
          tabIndex: undefined,
        })}
      >
        {content}
      </a>
    );
  }

  return (
    <Button
      className={classes}
      data-slot="menu-item"
      data-state={state}
      type="button"
      unstyled
      {...(rest as ComponentProps<"button">)}
      disabled={state === "disabled" || (rest as ComponentProps<"button">).disabled}
    >
      {content}
    </Button>
  );
}
