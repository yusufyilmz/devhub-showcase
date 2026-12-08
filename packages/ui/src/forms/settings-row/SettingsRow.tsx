"use client";

import { useId } from "react";

import { cn } from "cn";

import { Switch } from "../../actions/switch";
import type { SettingsRowProps } from "./types";

export function SettingsRow(props: SettingsRowProps) {
  const { className, description, icon, title, variant = "information" } = props;
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = description == null ? undefined : `${id}-description`;

  return (
    <div
      className={cn(
        "flex w-full min-w-0 items-center gap-sm rounded-md border border-border bg-card p-3 text-card-foreground",
        className,
      )}
      data-slot="settings-row"
      data-variant={variant}
    >
      {icon && (
        <span aria-hidden="true" className="shrink-0 text-muted-foreground [&>svg]:size-4">
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p className="font-semibold text-sm leading-tight" id={titleId}>
          {title}
        </p>
        {descriptionId && (
          <p className="mt-1 text-xs leading-normal text-muted-foreground" id={descriptionId}>
            {description}
          </p>
        )}
      </div>
      {props.variant === "switch" && (
        <Switch
          aria-describedby={descriptionId}
          aria-labelledby={titleId}
          checked={props.checked}
          defaultChecked={props.defaultChecked}
          disabled={props.disabled}
          onCheckedChange={props.onCheckedChange}
        />
      )}
    </div>
  );
}
