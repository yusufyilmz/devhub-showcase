/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */
"use client";

import "./tag.css";

import { cn } from "cn";
import { X } from "lucide-react";

import { Button } from "../../buttons/button";
import { sizes, tagStyles, variants } from "./styles";
import type { TagProps } from "./types";

export function Tag({
  children,
  className,
  label,
  onClick,
  onRemove,
  removeLabel,
  selected,
  shiny = false,
  size = "m",
  variant = "neutral",
}: TagProps) {
  const content = label || children;

  return (
    <span
      className={cn(
        tagStyles.base,
        selected === false ? tagStyles.unselected : variants[variant],
        selected === true && tagStyles.selected,
        sizes[size],
        onClick && tagStyles.interactive,
        className,
      )}
      data-shiny={shiny || undefined}
      data-slot="tag"
    >
      {onClick ? (
        <Button
          aria-pressed={selected}
          className={tagStyles.label}
          onClick={onClick}
          type="button"
          variant="unstyled"
        >
          {content}
        </Button>
      ) : (
        <span className="min-w-0 wrap-anywhere">{content}</span>
      )}
      {onRemove && (
        <Button
          aria-label={removeLabel ?? (label ? `Remove ${label}` : "Remove tag")}
          className={tagStyles.remove}
          onClick={onRemove}
          type="button"
          variant="unstyled"
        >
          <X aria-hidden="true" size={12} />
        </Button>
      )}
    </span>
  );
}
