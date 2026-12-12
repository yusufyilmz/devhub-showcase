"use client";

import type { ReactNode } from "react";

import { Button } from "../../actions/button";
import { cn } from "../../theme/cn";
import { useListContext } from "../list/ListContext";

export type ListItemProps = {
  children: ReactNode;
  className?: string;
  /** Makes the item a button. */
  onClick?: () => void;
};

/** One entry in a List. Inside a disc list it draws its own disc marker. */
export function ListItem({ children, className, onClick }: ListItemProps) {
  const { listStyle } = useListContext();
  const isDisc = listStyle === "disc";

  const content = isDisc ? (
    <>
      <span aria-hidden="true" className="size-[5px] shrink-0 rounded-full bg-muted-foreground" />
      <span className="min-w-0 wrap-anywhere text-sm leading-[18px] text-foreground">
        {children}
      </span>
    </>
  ) : (
    children
  );

  return (
    <li
      className={cn(
        isDisc
          ? "flex items-center gap-s"
          : "p-2 in-data-[list-density=compact]:p-0 marker:text-muted-foreground",
        onClick && "cursor-pointer transition duration-200",
        className,
      )}
    >
      {onClick ? (
        <Button
          className={cn("w-full text-left", isDisc && "flex items-center gap-s")}
          onClick={onClick}
          type="button"
          unstyled
        >
          {content}
        </Button>
      ) : (
        content
      )}
    </li>
  );
}
