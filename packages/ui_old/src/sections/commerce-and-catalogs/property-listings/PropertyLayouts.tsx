"use client";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { isSectionImage } from "../../../display/media/section-image";
import { Label } from "../../../forms/label";
import { NativeSelect, NativeSelectOption } from "../../../forms/native-select";

type SearchField = {
  id: string;
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
};
type Listing = {
  id: string;
  title: string;
  kind: string;
  price: string;
  details: string;
  image?: { src: string; alt: string };
  action?: { label: string; href: string };
};
export type PropertyLayoutsProps = {
  title: string;
  searchLabel: string;
  fields: readonly SearchField[];
  onSearch?: (values: Readonly<Record<string, string>>) => void;
  results?: { title: string; order?: string; items: readonly Listing[] };
};

function listingHref(href: string) {
  return safeLink(href) || /^\/(?![\\/])/.test(href) ? href : undefined;
}

export function PropertyLayouts({
  title,
  searchLabel,
  fields,
  onSearch,
  results,
}: PropertyLayoutsProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="@container text-foreground">
      <div className="mx-auto grid max-w-7xl gap-md px-md py-2xl @min-[48rem]:px-xl">
        <h2
          className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight"
          id={headingId}
        >
          {title}
        </h2>
        <form
          className="grid gap-xs rounded-xl bg-muted p-sm @min-[48rem]:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            onSearch?.(
              Object.fromEntries(
                fields.map((field) => [field.id, String(data.get(field.id) ?? "")]),
              ),
            );
          }}
        >
          {fields.map((field) => (
            <Label
              className="grid min-w-0 gap-1 rounded-md bg-card px-sm py-xs"
              key={field.id}
              unstyled
            >
              <span className="text-xs text-muted-foreground">{field.label}</span>
              <NativeSelect
                className="w-full bg-transparent text-sm"
                defaultValue={field.value}
                key={field.value}
                name={field.id}
                unstyled
              >
                {field.options.map((option) => (
                  <NativeSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Label>
          ))}
          <StudioButton className="self-center" disabled={!onSearch} type="submit">
            {searchLabel}
          </StudioButton>
        </form>
      </div>
      {results && (
        <div className="bg-muted">
          <div className="mx-auto grid max-w-7xl gap-lg px-md py-2xl @min-[48rem]:px-xl">
            <div className="flex flex-wrap items-baseline justify-between gap-sm">
              <h3 className="text-2xl font-semibold">{results.title}</h3>
              {results.order && <p className="text-sm text-muted-foreground">{results.order}</p>}
            </div>
            <ul className="m-0 grid min-w-0 list-none gap-md p-0 @min-[48rem]:grid-cols-3">
              {results.items.map((item) => (
                <li key={item.id}>
                  <Card
                    className="grid min-w-0 overflow-hidden rounded-xl"
                    interaction="static"
                    layout="plain"
                  >
                    {item.image && isSectionImage(item.image.src) && (
                      // biome-ignore lint/performance/noImgElement: Catalog media is supplied by the listing owner.
                      <img
                        alt={item.image.alt}
                        className="aspect-[1.45] w-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        src={item.image.src}
                      />
                    )}
                    <div className="grid gap-sm p-md">
                      <p className="font-mono text-xs text-primary">{item.kind}</p>
                      <p className="text-xl font-semibold">{item.price}</p>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.details}</p>
                      {item.action && listingHref(item.action.href) && (
                        <StudioButton href={item.action.href} variant="outline">
                          {item.action.label}
                        </StudioButton>
                      )}
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
