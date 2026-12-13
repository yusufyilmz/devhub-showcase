"use client";

import { useState } from "react";

import { cn } from "cn";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "../../actions/button";

export type ThemeMode = "system" | "dark" | "light";

export type ThemeModeSwitchProps = {
  className?: string;
  defaultValue?: ThemeMode;
  labels?: Record<ThemeMode, string>;
  onValueChange?: (mode: ThemeMode) => void;
  value?: ThemeMode;
};

const MODES: { icon: typeof Sun; mode: ThemeMode }[] = [
  { icon: Monitor, mode: "system" },
  { icon: Moon, mode: "dark" },
  { icon: Sun, mode: "light" },
];

const DEFAULT_LABELS: Record<ThemeMode, string> = {
  dark: "Dark theme",
  light: "Light theme",
  system: "System theme",
};

/** System / dark / light segmented icon buttons. Wire `value` to the theme provider. */
export function ThemeModeSwitch({
  className,
  defaultValue = "system",
  labels = DEFAULT_LABELS,
  onValueChange,
  value,
}: ThemeModeSwitchProps) {
  const [internal, setInternal] = useState<ThemeMode>(defaultValue);
  const current = value ?? internal;
  return (
    <fieldset
      className={cn(
        "m-0 flex min-w-0 items-center gap-(--spacing-xs) rounded-lg border-0 p-(--spacing-xs)",
        className,
      )}
      data-slot="theme-mode-switch"
    >
      <legend className="sr-only">Theme mode</legend>
      {MODES.map(({ icon: Icon, mode }) => (
        <Button
          aria-label={labels[mode]}
          aria-pressed={current === mode}
          key={mode}
          onClick={() => {
            setInternal(mode);
            onValueChange?.(mode);
          }}
          size="icon-lg"
          variant={current === mode ? "default" : "outline"}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </fieldset>
  );
}
