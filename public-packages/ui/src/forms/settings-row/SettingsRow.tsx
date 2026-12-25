"use client";

import type { ReactNode } from "react";
import { useId } from "react";

import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { Switch } from "../switch";

type SettingsRowBase = {
  className?: string;
  /** Supporting copy under the title. Omit it for a single-line row. */
  description?: ReactNode;
  /** Decorative icon shown before the copy. */
  icon?: ReactNode;
  title: string;
};

export type SettingsRowProps = SettingsRowBase &
  (
    | { variant?: "information" }
    | {
        variant: "switch";
        checked?: boolean;
        defaultChecked?: boolean;
        disabled?: boolean;
        onCheckedChange?: (checked: boolean) => void;
      }
  );

/** Show a setting with its icon, copy and an optional switch. */
export function SettingsRow(props: SettingsRowProps) {
  const { className, description, icon, title, variant = "information" } = props;
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = description == null ? undefined : `${id}-description`;

  return (
    <div
      className={cn(
        "flex w-full min-w-0 items-center gap-sm rounded-md border border-border bg-card p-sm text-card-foreground",
        className,
      )}
      data-slot="settings-row"
      data-variant={variant}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="shrink-0 text-foreground [&>svg]:size-5"
          data-slot="settings-row-icon"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-xs wrap-anywhere">
        <Typography
          as="p"
          className="text-sm leading-4.5 font-semibold text-foreground"
          id={titleId}
          variant="inherit"
        >
          {title}
        </Typography>
        {descriptionId ? (
          <Typography
            as="p"
            className="text-xs leading-4.5 text-muted-foreground"
            id={descriptionId}
            variant="inherit"
          >
            {description}
          </Typography>
        ) : null}
      </div>
      {props.variant === "switch" ? (
        <Switch
          aria-describedby={descriptionId}
          aria-labelledby={titleId}
          checked={props.checked}
          defaultChecked={props.defaultChecked}
          disabled={props.disabled}
          onCheckedChange={props.onCheckedChange}
        />
      ) : null}
    </div>
  );
}
