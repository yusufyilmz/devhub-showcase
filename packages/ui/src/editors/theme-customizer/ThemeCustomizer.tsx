"use client";

import type { ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import {
  ControlledAppearanceOptions,
  type ControlledAppearanceOptionsProps,
} from "../../effects/appearance/AppearanceOptions";
import { Typography } from "../../typography/typography";

export type ThemeCustomizerProps = ControlledAppearanceOptionsProps & {
  title: string;
  description?: string;
  preview?: ReactNode;
  codeControl?: ReactNode;
  code?: ReactNode;
  samples?: ReactNode;
  viewport?: "wide" | "compact";
  onReset?: () => void;
};

export function ThemeCustomizer({
  title,
  description,
  preview,
  onReset,
  viewport = "wide",
  codeControl,
  code,
  samples,
  ...options
}: ThemeCustomizerProps) {
  return (
    <section
      className="@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground"
      data-slot="theme-customizer"
    >
      <header className="grid gap-xs">
        <Typography as="h2" className="text-lg font-semibold wrap-anywhere" variant="inherit">
          {title}
        </Typography>
        {description && (
          <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
            {description}
          </Typography>
        )}
      </header>
      <div
        className={cn(
          "grid min-w-0 gap-md",
          viewport === "wide" && preview && "@min-[44rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
        )}
      >
        <ControlledAppearanceOptions {...options} />
        {preview && <div className="min-w-0 self-start">{preview}</div>}
      </div>
      {samples}
      {codeControl}
      {code}
      {onReset && (
        <Button className="justify-self-start" onClick={onReset} type="button" variant="outline">
          Reset appearance
        </Button>
      )}
    </section>
  );
}
