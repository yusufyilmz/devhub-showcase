"use client";

import { useState } from "react";

import { Check, ChevronDown, Globe } from "lucide-react";

import { Button } from "../../actions/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";

export type LanguageSwitchOption = {
  value: string;
  /** Short code shown on the control, such as "EN". */
  code: string;
  /** Full language name, announced to assistive technology. */
  label: string;
};

export type LanguageSwitchProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options?: LanguageSwitchOption[];
  disabled?: boolean;
  className?: string;
};

const defaultOptions: LanguageSwitchOption[] = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];

/** Opens a compact language menu. The host owns locale persistence and navigation. */
export function LanguageSwitch({
  value,
  defaultValue,
  onValueChange,
  options = defaultOptions,
  disabled = false,
  className,
}: LanguageSwitchProps) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value);
  const selected = value ?? internal;
  const current = options.find((option) => option.value === selected);
  if (!options.length) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={current ? `Language: ${current.label}` : "Language"}
          className={className}
          disabled={disabled}
          size="sm"
          variant="outline"
        >
          <Globe aria-hidden="true" />
          {current?.code}
          <ChevronDown aria-hidden="true" className="size-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent aria-label="Language" className="rounded-lg">
        {options.map((option) => {
          const checked = option.value === selected;
          return (
            <DropdownMenuItem
              aria-checked={checked}
              key={option.value}
              onSelect={() => {
                if (disabled || checked) return;
                if (value === undefined) setInternal(option.value);
                onValueChange?.(option.value);
              }}
              role="menuitemradio"
            >
              <span className="flex items-center justify-between gap-sm">
                {option.label}
                <span
                  aria-hidden="true"
                  className="flex items-center gap-s text-xs text-muted-foreground"
                >
                  {option.code}
                  {checked ? <Check /> : null}
                </span>
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
