"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import { ToggleGroup } from "../../actions/toggle-group";

export type ThemeMode = "system" | "dark" | "light";

export type ThemeModeSwitchProps = {
  value?: ThemeMode;
  defaultValue?: ThemeMode;
  onValueChange?: (value: ThemeMode) => void;
  disabled?: boolean;
  className?: string;
};

const modes = [
  { icon: Monitor, label: "System", value: "system" },
  { icon: Moon, label: "Dark", value: "dark" },
  { icon: Sun, label: "Light", value: "light" },
] as const;

/** Choose whether the interface follows the system, or stays dark or light. */
export function ThemeModeSwitch({
  value,
  defaultValue = "system",
  onValueChange,
  disabled = false,
  className,
}: ThemeModeSwitchProps) {
  return (
    <ToggleGroup
      aria-label="Theme"
      className={className}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(next) => onValueChange?.(next as ThemeMode)}
      options={modes.map(({ icon: Icon, label, value: mode }) => ({
        label: (
          <>
            <Icon aria-hidden="true" className="size-4" />
            <span className="sr-only">{label}</span>
          </>
        ),
        value: mode,
      }))}
      value={value}
    />
  );
}
