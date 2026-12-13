"use client";

import { useId, useState } from "react";

import { cn } from "cn";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { isSectionImage } from "../../../display/media/section-image";
import { Chip } from "../../../feedback/tag/Chip";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";

export type CollectionGridItem = {
  id: string;
  title: string;
  href?: string;
  actionLabel?: string;
  image?: { src: string; alt: string };
  category?: string;
  description?: string;
  price?: string;
};

export type CollectionGridSectionProps = {
  layout: "editorial" | "filtered";
  title?: string;
  description?: string;
  items: readonly CollectionGridItem[];
  filters?: {
    label: string;
    allLabel: string;
    options: readonly { id: string; label: string }[];
  };
  emptyMessage?: string;
};

function collectionHref(href: string | undefined) {
  if (!href) return undefined;
  return href.startsWith("#") || safeLink(href) || /^\/(?![\\/])/.test(href) ? href : undefined;
}

export function CollectionGridSection({
  layout,
  title,
  description,
  items,
  filters,
  emptyMessage,
}: CollectionGridSectionProps) {
  const titleId = useId();
  const [selected, setSelected] = useState<string>();
  const activeFilters = layout === "filtered" ? filters : undefined;
  const activeCategory = activeFilters?.options.find((option) => option.id === selected)?.id;
  const results = activeCategory ? items.filter((item) => item.category === activeCategory) : items;

  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      className="mx-auto grid max-w-7xl gap-lg px-5 py-xl"
    >
      {title && (
        <SectionHeading
          description={description}
          id={titleId}
          level={2}
          title={title}
          variant={layout === "editorial" ? "display" : "standard"}
        />
      )}
      {activeFilters && (
        <fieldset className="flex min-w-0 flex-wrap gap-xs">
          <legend className="sr-only">{activeFilters.label}</legend>
          <Chip
            label={activeFilters.allLabel}
            onClick={() => setSelected(undefined)}
            selected={!activeCategory}
          />
          {activeFilters.options.map((option) => (
            <Chip
              key={option.id}
              label={option.label}
              onClick={() => setSelected(option.id)}
              selected={activeCategory === option.id}
            />
          ))}
        </fieldset>
      )}
      {results.length > 0 ? (
        <ul
          className={cn(
            "m-0 grid list-none gap-sm p-0 md:gap-md",
            layout === "filtered" ? "grid-cols-2 md:grid-cols-4" : "md:grid-cols-3",
          )}
        >
          {results.map(({ id, title, href, image, price, description, actionLabel }) => {
            const itemHref = collectionHref(href);
            return (
              <li className="min-w-0" key={id}>
                <article className="grid gap-xs">
                  {image && isSectionImage(image.src) && (
                    // biome-ignore lint/performance/noImgElement: Consumer media loads in the browser without a server proxy.
                    <img
                      alt={image.alt}
                      className={cn(
                        "w-full rounded-xl bg-muted object-cover",
                        layout === "editorial"
                          ? "aspect-[410/295]"
                          : "aspect-[5/6] md:aspect-[302/380]",
                      )}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      src={image.src}
                    />
                  )}
                  <div className="flex flex-wrap items-baseline justify-between gap-xs">
                    <h3 className="font-medium wrap-anywhere">
                      {itemHref && !actionLabel ? (
                        <a className="underline-offset-4 hover:underline" href={itemHref}>
                          {title}
                        </a>
                      ) : (
                        title
                      )}
                    </h3>
                    {price && <p className="text-sm">{price}</p>}
                  </div>
                  {description && <p className="text-sm text-muted-foreground">{description}</p>}
                  {actionLabel && (
                    <StudioButton disabled={!itemHref} href={itemHref} variant="outline">
                      {actionLabel}
                    </StudioButton>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        emptyMessage && <p role="status">{emptyMessage}</p>
      )}
    </section>
  );
}
