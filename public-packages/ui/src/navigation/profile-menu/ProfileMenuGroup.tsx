"use client";

import { type ReactNode, useId } from "react";

export type ProfileMenuGroupProps = {
  /** Small heading above the items, such as "Jobs". */
  label?: string;
  children: ReactNode;
};

/** A block of menu items. Blocks after the first are separated by a rule. */
export function ProfileMenuGroup({ label, children }: ProfileMenuGroupProps) {
  const labelId = useId();

  return (
    <div
      className="mx-xs flex flex-col gap-0.5 border-t border-border py-xs first:border-t-0"
      data-slot="profile-menu-group"
      {...(label && { "aria-labelledby": labelId, role: "group" })}
    >
      {label ? (
        <span
          className="px-2.5 pt-1.5 pb-0.5 text-[length:calc(0.6875rem*var(--text-scale))] font-semibold tracking-[0.06em] text-muted-foreground uppercase"
          id={labelId}
        >
          {label}
        </span>
      ) : null}
      {children}
    </div>
  );
}
