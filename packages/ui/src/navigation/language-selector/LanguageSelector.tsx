"use client";

import { useState } from "react";

import { Check, ChevronDown, Globe } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { navigationMenuShadow } from "../menu-styles";

export type LanguageSelectorOption = {
  value: string;
  label: string;
  /** Optional short code for the compact control. */
  code?: string;
};

type LanguageSelectorCommon = {
  /** Text identifying the language selector. */
  label?: string;
  options: LanguageSelectorOption[];
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

export type LanguageSelectorProps = LanguageSelectorCommon &
  (
    | { presentation?: "field"; value: string; defaultValue?: never }
    | { presentation: "compact"; value?: string; defaultValue?: string }
  );

/** Select an interface language. Locale persistence and navigation belong to the host. */
export function LanguageSelector({
  label = "Language",
  presentation = "field",
  value,
  defaultValue,
  options,
  onValueChange,
  disabled = false,
  className,
}: LanguageSelectorProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const selected = value ?? internal;
  const current = options.find((option) => option.value === selected);
  const compact = presentation === "compact";
  if (compact && !options.length) return null;
  const currentLabel =
    current?.code && !current.label.split(/\s+/).includes(current.code)
      ? `${current.code} · ${current.label}`
      : current?.label;

  return (
    <DropdownMenu>
      {compact ? (
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={currentLabel ? `${label}: ${currentLabel}` : label}
            className={className}
            disabled={disabled}
            size="lg"
            variant="outline"
          >
            <Globe aria-hidden="true" />
            {current?.code}
            <ChevronDown aria-hidden="true" className="size-3" />
          </Button>
        </DropdownMenuTrigger>
      ) : (
        <DropdownMenuTrigger
          className={cn(
            "inline-flex h-14 w-50 min-w-0 items-center justify-between gap-s rounded-lg border border-border bg-card px-sm py-s text-left text-foreground outline-none cursor-pointer transition-colors motion-duration-fast hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          data-slot="language-selector"
          disabled={disabled}
        >
          <span className="flex min-w-0 flex-col leading-normal">
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className="truncate text-base">{current?.label ?? value}</span>
          </span>
          <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-foreground" />
        </DropdownMenuTrigger>
      )}
      <DropdownMenuContent
        align={compact ? "start" : "end"}
        aria-label={label}
        className={cn(
          navigationMenuShadow,
          compact ? "rounded-lg" : "min-w-(--radix-dropdown-menu-trigger-width)",
        )}
      >
        {options.map((option) => {
          const checked = option.value === selected;
          return (
            <DropdownMenuItem
              aria-checked={compact ? checked : undefined}
              className="[&_svg]:text-primary"
              key={option.value}
              onSelect={() => {
                if (disabled || (compact && checked)) return;
                if (value === undefined) setInternal(option.value);
                onValueChange?.(option.value);
              }}
              role={compact ? "menuitemradio" : "menuitem"}
            >
              <span className="flex min-w-0 items-center justify-between gap-sm">
                {option.label}
                <span
                  aria-hidden="true"
                  className="flex items-center gap-s text-xs text-muted-foreground"
                >
                  {compact ? option.code : null}
                  {checked ? <Check className="size-4" /> : null}
                </span>
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
