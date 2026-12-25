"use client";

import type { ReactNode } from "react";

import { Button } from "../../../actions/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../collections/disclosure-item";
import { cn } from "../../../styles/cn";
import { Typography } from "../../../typography/typography";
import {
  ControlledAppearanceOptions,
  type ControlledAppearanceOptionsProps,
} from "../appearance-options/ControlledAppearanceOptions";

export type AppearanceCustomizerProps = ControlledAppearanceOptionsProps & {
  title: string;
  description?: string;
  preview?: ReactNode;
  /** Turns the preview into a collapsible panel with this trigger label. */
  previewHeader?: ReactNode;
  codeControl?: ReactNode;
  code?: ReactNode;
  samples?: ReactNode;
  viewport?: "wide" | "compact";
};

/** Edit appearance overrides with an isolated preview and optional samples or code. */
export function AppearanceCustomizer({
  title,
  description,
  preview,
  previewHeader,
  onReset,
  viewport = "wide",
  codeControl,
  code,
  samples,
  ...options
}: AppearanceCustomizerProps) {
  return (
    <section
      className="@container grid min-w-0 gap-md rounded-xl border border-border bg-card p-md text-card-foreground shadow-sm"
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
          "[&>.appearance-visual-options_.appearance-section]:rounded-lg [&>.appearance-visual-options_.appearance-section]:bg-card [&>.appearance-visual-options_.appearance-section]:p-sm [&>.appearance-visual-options_.appearance-section]:shadow-xs",
          viewport === "wide" &&
            preview &&
            "@min-[44rem]:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]",
        )}
      >
        <ControlledAppearanceOptions
          categoryLabel={`${title} categories`}
          {...options}
          onReset={onReset}
        />
        {preview && (
          <div
            className={cn(
              "order-first min-w-0 self-start",
              viewport === "wide" &&
                "@min-[44rem]:sticky @min-[44rem]:top-4 @min-[44rem]:order-last",
            )}
          >
            {previewHeader ? (
              <Collapsible
                className="relative z-10 gap-0 rounded-2xl bg-transparent px-0 py-0 shadow-xl"
                defaultOpen
              >
                <CollapsibleTrigger className="rounded-2xl px-md py-sm">
                  {previewHeader}
                </CollapsibleTrigger>
                <CollapsibleContent className="rounded-b-2xl text-base">
                  {preview}
                </CollapsibleContent>
              </Collapsible>
            ) : (
              preview
            )}
          </div>
        )}
      </div>
      {samples}
      {codeControl}
      {code}
      {options.section && onReset && (
        <Button className="justify-self-start" onClick={onReset} type="button" variant="outline">
          Reset appearance
        </Button>
      )}
    </section>
  );
}
