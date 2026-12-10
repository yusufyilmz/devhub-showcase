"use client";

import { ToggleGroup } from "../../actions/toggle-group";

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

/** Switch between two or more languages with compact codes in one control. */
export function LanguageSwitch({
  value,
  defaultValue,
  onValueChange,
  options = defaultOptions,
  disabled = false,
  className,
}: LanguageSwitchProps) {
  return (
    <ToggleGroup
      aria-label="Language"
      className={className}
      defaultValue={defaultValue ?? options[0]?.value}
      disabled={disabled}
      onValueChange={onValueChange}
      options={options.map((option) => ({
        label: (
          <>
            <span aria-hidden="true" className="text-xs font-semibold">
              {option.code}
            </span>
            <span className="sr-only">{option.label}</span>
          </>
        ),
        value: option.value,
      }))}
      value={value}
    />
  );
}
