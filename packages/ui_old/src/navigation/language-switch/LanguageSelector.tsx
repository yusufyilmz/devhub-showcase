"use client";

import { cn } from "cn";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../forms/select/select";

export type LanguageOption = { label: string; value: string };

export type LanguageSelectorProps = {
  className?: string;
  disabled?: boolean;
  /** Caption above the selected language, e.g. "Language". */
  label: string;
  onValueChange?: (value: string) => void;
  options: readonly LanguageOption[];
  value: string;
};

/** Two-line language select used in footers and settings: caption plus the selected language. */
export function LanguageSelector({
  className,
  disabled,
  label,
  onValueChange,
  options,
  value,
}: LanguageSelectorProps) {
  return (
    <Select disabled={disabled} onValueChange={onValueChange} value={value}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          "data-[size=default]:h-14 h-14 w-50 gap-(--spacing-s) rounded-lg border-border bg-card px-(--spacing-sm) py-(--spacing-s) text-left shadow-none dark:bg-card [&_svg]:size-5 [&_svg]:opacity-100 [&_svg]:text-foreground!",
          className,
        )}
        data-slot="language-selector"
      >
        <span className="flex min-w-0 flex-1 flex-col items-start">
          <span className="text-xs text-muted-foreground">{label}</span>
          <span className="text-base text-foreground">
            <SelectValue />
          </span>
        </span>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
