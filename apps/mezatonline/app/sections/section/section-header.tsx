"use client";

import { type KeyboardEvent, useState } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { Badge } from "../../components/badge";
import { Button } from "../../components/button";
import type { SectionHeaderProps } from "./types";

const variantClassName: Record<NonNullable<SectionHeaderProps["variant"]>, string> = {
  card: "rounded-xl border border-border bg-card p-4 shadow-sm",
  minimal: "border-b border-border pb-3",
  standard: "rounded-lg bg-muted/40 px-3 py-2",
};

export function SectionHeader({
  icon,
  title,
  subtitle,
  badge,
  collapsible = false,
  defaultExpanded = true,
  onExpandChange,
  variant = "standard",
  onClick,
  className,
}: SectionHeaderProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const interactive = Boolean(onClick || collapsible);

  const handleClick = () => {
    if (collapsible) {
      const next = !expanded;
      setExpanded(next);
      onExpandChange?.(next);
    }
    onClick?.();
  };

  const handleKeyDown = interactive
    ? (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }
    : undefined;

  return (
    <div
      className={cn(
        "flex min-w-0 items-start gap-3",
        interactive && "cursor-pointer",
        variantClassName[variant],
        className,
      )}
      onClick={interactive ? handleClick : undefined}
      onKeyDown={handleKeyDown}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      {icon ? (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
          {icon}
        </div>
      ) : null}
      <div className="min-w-0 flex-1 grid gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="m-0 text-base font-semibold tracking-tight wrap-anywhere">{title}</h3>
          {badge !== undefined ? (
            <Badge className="shrink-0" variant="secondary">
              {badge}
            </Badge>
          ) : null}
        </div>
        {subtitle ? (
          <p className="m-0 text-sm leading-relaxed text-muted-foreground wrap-anywhere">
            {subtitle}
          </p>
        ) : null}
      </div>
      {collapsible ? (
        <Button
          aria-expanded={expanded}
          className={cn("shrink-0", expanded && "rotate-180")}
          size="icon-sm"
          tabIndex={-1}
          type="button"
          variant="ghost"
        >
          <ChevronDown aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
