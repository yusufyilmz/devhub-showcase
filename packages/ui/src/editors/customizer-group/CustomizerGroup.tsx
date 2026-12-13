import { type ReactNode, useId } from "react";

import { cn } from "cn";

import { Typography } from "../../typography/typography";

export type CustomizerGroupName = "color" | "font" | "size" | "surface" | "motion";

const groups: Record<CustomizerGroupName, [string, string]> = {
  color: ["Color", "Color mode, palette, theme, and companion"],
  font: ["Font", "Typeface, weight, and tracking"],
  motion: ["Motion", "Animation and depth"],
  size: ["Size", "Type size, spacing, and corners"],
  surface: ["Surface", "Borders, shadows, and clarity"],
};

export type CustomizerGroupProps = {
  group: CustomizerGroupName;
  title?: string;
  description?: string;
  children?: ReactNode;
  selectFields?: ReactNode;
  className?: string;
};

export function CustomizerGroup({
  group,
  title,
  description,
  children,
  selectFields,
  className,
}: CustomizerGroupProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-group={group}
      data-slot="customizer-group"
    >
      <header className="grid gap-1">
        <Typography as="h3" className="text-lg font-semibold" id={headingId} variant="inherit">
          {title ?? groups[group][0]}
        </Typography>
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {description ?? groups[group][1]}
        </Typography>
      </header>
      {children}
      {selectFields}
    </section>
  );
}
