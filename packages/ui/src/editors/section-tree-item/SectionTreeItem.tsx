"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { Eye, EyeOff, GripVertical, Layers, Lock } from "lucide-react";

import { StudioButton } from "../../actions/studio-button";

export type SectionTreeItemState =
  | "default"
  | "selected"
  | "hidden"
  | "locked"
  | "dragging"
  | "focused";

export type SectionTreeItemProps = Omit<ComponentProps<"div">, "title"> & {
  actionIcon?: ReactNode;
  detail?: string;
  handleProps?: ComponentProps<"span">;
  icon?: ReactNode;
  onAction?: () => void;
  showHandle?: boolean;
  state?: SectionTreeItemState;
  title: string;
};

const END_ACTION = {
  default: { Icon: Eye, label: "Hide section" },
  hidden: { Icon: EyeOff, label: "Show section" },
  locked: { Icon: Lock, label: "Locked" },
} as const;

/** Editor navigation row for page / section trees. Drag and keyboard behaviour are supplied by the host list. */
export function SectionTreeItem({
  actionIcon,
  className,
  detail,
  handleProps,
  icon,
  onAction,
  showHandle = true,
  state = "default",
  title,
  ...props
}: SectionTreeItemProps) {
  const dim = state === "hidden";
  const { Icon: EndIcon, label: actionLabel } =
    END_ACTION[state === "locked" || state === "hidden" ? state : "default"];
  return (
    <div
      aria-current={state === "selected" ? "true" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2.5",
        state === "selected" && "border-primary bg-muted",
        state === "dragging" && "border-primary shadow-lg",
        state === "focused" && "ring-[3px] ring-ring/50",
        className,
      )}
      data-slot="section-tree-item"
      data-state={state}
      {...props}
    >
      {showHandle ? (
        <span aria-hidden className="shrink-0 cursor-grab text-muted-foreground" {...handleProps}>
          <GripVertical className="size-[18px]" />
        </span>
      ) : null}
      <span
        className={cn(
          "flex shrink-0 rounded-md bg-muted p-[7px] text-primary",
          dim && "opacity-60",
        )}
      >
        {icon ?? <Layers className="size-[18px]" />}
      </span>
      <span className={cn("flex min-w-0 flex-1 flex-col gap-0.5", dim && "opacity-60")}>
        <span className="truncate text-sm leading-tight font-semibold text-foreground">
          {title}
        </span>
        {detail ? <span className="truncate text-xs text-muted-foreground">{detail}</span> : null}
      </span>
      <StudioButton
        aria-label={actionLabel}
        className="flex size-8 shrink-0 items-center justify-center rounded-md text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        disabled={state === "locked"}
        onClick={onAction}
        type="button"
        variant="unstyled"
      >
        {actionIcon ?? <EndIcon className="size-[18px]" />}
      </StudioButton>
    </div>
  );
}
