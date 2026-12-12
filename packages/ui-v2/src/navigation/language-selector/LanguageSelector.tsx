import { cn } from "cn";
import { Check, ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";

export type LanguageSelectorOption = {
  value: string;
  label: string;
};

export type LanguageSelectorProps = {
  /** Visible caption above the current language, such as "Language". */
  label?: string;
  /** Value of the selected language. */
  value: string;
  options: LanguageSelectorOption[];
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

/** Pick the interface language from a menu that shows the current language. */
export function LanguageSelector({
  label = "Language",
  value,
  options,
  onValueChange,
  disabled = false,
  className,
}: LanguageSelectorProps) {
  const current = options.find((option) => option.value === value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex h-14 w-50 min-w-0 items-center justify-between gap-s rounded-lg border border-border bg-card px-sm py-s text-left text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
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
      <DropdownMenuContent align="end" aria-label={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <DropdownMenuItem key={option.value} onSelect={() => onValueChange?.(option.value)}>
              <span className="flex min-w-0 items-center gap-2">
                <span className="flex-1">{option.label}</span>
                {selected ? <Check aria-hidden="true" className="size-4 text-primary" /> : null}
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
