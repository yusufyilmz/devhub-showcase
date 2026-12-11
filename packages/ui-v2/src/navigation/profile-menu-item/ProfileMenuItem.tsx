import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

export type ProfileMenuItemState = "default" | "hover" | "focus" | "disabled" | "destructive";

type ProfileMenuItemCommon = {
  /** Glyph shown before the label, usually a Lucide icon. */
  icon?: ReactNode;
  /** Hides the icon even when one is given. */
  showIcon?: boolean;
  /** Visual state. Hover and focus also apply through the pointer and keyboard. */
  state?: ProfileMenuItemState;
  density?: "compact" | "comfortable";
};

export type ProfileMenuItemProps =
  | (ComponentProps<"a"> & ProfileMenuItemCommon & { href: string })
  | (ComponentProps<"button"> & ProfileMenuItemCommon & { href?: undefined });

const stateClass: Record<ProfileMenuItemState, string> = {
  default:
    "text-foreground hover:bg-primary/12 hover:text-primary focus-visible:bg-primary/12 focus-visible:text-primary",
  destructive: "text-destructive-text hover:bg-destructive/10 focus-visible:bg-destructive/10",
  disabled: "pointer-events-none cursor-not-allowed text-muted-foreground opacity-50",
  focus: "bg-primary/12 text-primary ring-2 ring-inset ring-ring",
  hover: "bg-muted text-foreground",
};

/** One action or destination inside the profile menu, with an optional leading icon. */
export function ProfileMenuItem(props: ProfileMenuItemProps) {
  const {
    icon,
    showIcon = true,
    state = "default",
    density = "compact",
    className,
    children,
    ...rest
  } = props;
  const classes = cn(
    "flex w-full min-w-0 items-center gap-3 rounded-xl px-3 py-[7px] text-left text-sm no-underline outline-none cursor-pointer transition-colors motion-duration-fast focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
    density === "comfortable" ? "min-h-11" : "min-h-9",
    stateClass[state],
    className,
  );
  const content = (
    <>
      {showIcon && icon ? (
        <span
          aria-hidden="true"
          className="inline-flex size-[17px] shrink-0 items-center justify-center [&_svg]:size-[17px]"
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </>
  );

  if (props.href !== undefined) {
    const { href, ...anchor } = rest as ComponentProps<"a"> & { href: string };
    // A link cannot be disabled, so it loses its destination, handler and place in the tab order.
    const disabled = state === "disabled";
    return (
      <a
        className={classes}
        data-slot="profile-menu-item"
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
    <button
      className={classes}
      data-slot="profile-menu-item"
      data-state={state}
      disabled={state === "disabled"}
      type="button"
      {...(rest as ComponentProps<"button">)}
    >
      {content}
    </button>
  );
}
