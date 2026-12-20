"use client";

import type { ReactNode } from "react";

import { ItemCollections } from "../../collections/item-collections";
import { ContentTabs } from "../../navigation/tabs";
import { PricingComparison, type PricingLabels } from "./PricingComparison";
import { useVisibleEntries } from "./useVisibleEntries";
import type { Visibility } from "./visibility";

type Entry = {
  id: string;
  title: string;
  content: ReactNode;
  details?: string[];
  visibility?: Visibility;
};

export function ServiceCollection({
  entries,
  label,
  layout,
  labels,
}: {
  entries: Entry[];
  label: string;
  labels: PricingLabels;
  layout: "tabs" | "accordion" | "carousel" | "numbered" | "index" | "comparison";
}) {
  const items = useVisibleEntries(entries);
  if (!items.length) return null;
  if (layout === "comparison")
    return <PricingComparison items={items} label={label} labels={labels} />;
  if (layout === "index")
    return (
      <>
        <nav aria-label={label} className="flex flex-wrap gap-md border-b pb-sm">
          {items.map(({ id, title }) => (
            <a className="underline" href={`#node-${id}`} key={id}>
              {title}
            </a>
          ))}
        </nav>
        {items.map(({ content }) => content)}
      </>
    );
  if (layout === "tabs")
    return (
      <ContentTabs
        className="[&_[role=tab]]:basis-48"
        data-renderer="tabs"
        items={items.map((item) => ({
          ...item,
          title: <span className="min-w-0 wrap-anywhere whitespace-normal">{item.title}</span>,
        }))}
        label={label}
      />
    );
  return (
    <ItemCollections
      items={items}
      label={label}
      renderer={layout === "numbered" ? "steps" : layout}
    />
  );
}
