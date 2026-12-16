import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

type VariantSamples = readonly (readonly [string, ReactNode])[];

type VariantGalleryProps = {
  variants: VariantSamples;
  /** Reserve a full row for controls whose layout depends on the available width. */
  wide?: boolean;
};

/** A Storybook-only comparison surface. Let the active toolbar theme style each example. */
export function VariantGallery({ variants, wide }: VariantGalleryProps) {
  return (
    <div
      className={cn(
        "grid w-full sm:w-[min(72rem,calc(100vw-6rem))] max-w-full min-w-0 items-start gap-lg text-foreground",
        wide ? "grid-cols-1" : "grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))]",
      )}
    >
      {variants.map(([label, sample]) => (
        <div className="grid min-w-0 grid-cols-1 gap-sm" data-story-variant={label} key={label}>
          <div className="border-b border-border pb-2 font-mono text-xs font-medium text-muted-foreground">
            {label}
          </div>
          <div className="min-w-0">{sample}</div>
        </div>
      ))}
    </div>
  );
}

export function GroupedVariantGallery({
  groups,
  wide,
}: {
  groups: readonly (readonly [string, VariantSamples])[];
  wide?: boolean;
}) {
  return (
    <div className="grid w-full min-w-0 gap-xl">
      {groups.map(([label, variants]) => (
        <section aria-label={label} className="grid min-w-0 gap-sm" key={label}>
          <h2 className="text-xl font-semibold">{label}</h2>
          <VariantGallery variants={variants} wide={wide} />
        </section>
      ))}
    </div>
  );
}
