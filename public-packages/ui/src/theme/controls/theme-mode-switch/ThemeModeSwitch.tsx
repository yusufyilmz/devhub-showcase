"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import { SegmentedControl } from "../../../actions/segmented-control";
import { cn } from "../../../styles/cn";

export type ThemeMode = "system" | "dark" | "light";

export type ThemeModeSwitchProps = {
  value?: ThemeMode;
  defaultValue?: ThemeMode;
  onValueChange?: (value: ThemeMode) => void;
  disabled?: boolean;
  className?: string;
  /** Translated names for the group and each mode. */
  labels?: Partial<Record<ThemeMode | "group", string>>;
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
  labels,
}: ThemeModeSwitchProps) {
  return (
    <SegmentedControl
      aria-label={labels?.group ?? "Theme"}
      className={cn(
        "gap-xs border-0 bg-transparent p-xs",
        "[&>button]:size-9 [&>button]:flex-none [&>button]:rounded-lg [&>button]:border-border [&>button]:bg-background [&>button]:px-0",
        "[&>button[aria-pressed=true]]:border-primary [&>button[aria-pressed=true]]:bg-primary [&>button[aria-pressed=true]]:text-primary-foreground",
        "[&>button[aria-pressed=true]]:after:absolute [&>button[aria-pressed=true]]:after:-bottom-(--spacing-xs) [&>button[aria-pressed=true]]:after:h-0.5 [&>button[aria-pressed=true]]:after:w-3.5 [&>button[aria-pressed=true]]:after:rounded-full [&>button[aria-pressed=true]]:after:bg-foreground",
        className,
      )}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={(next) => onValueChange?.(next as ThemeMode)}
      options={modes.map(({ icon: Icon, label, value: mode }) => ({
        label: (
          <>
            <Icon aria-hidden="true" className="size-4" />
            <span className="sr-only">{labels?.[mode] ?? label}</span>
          </>
        ),
        value: mode,
      }))}
      presentation="toggle-group"
      value={value}
    />
  );
}
