"use client";

import type { ReactNode } from "react";

import { getMessages } from "@internal/config/i18n";
import type { PageForgeSectionNode } from "@internal/types/page";
import { ItemCollections } from "@mydevstudio/ui/item-collections";
import { ContentTabs } from "@mydevstudio/ui/tabs";

import { PricingComparison } from "./PricingComparison";
import { useVisibleEntries } from "./useVisibleEntries";

type Entry = {
  id: string;
  title: string;
  content: ReactNode;
  details?: string[];
  visibility?: PageForgeSectionNode["visibility"];
};

export function ServiceCollection({
  entries,
  label,
  layout,
  language,
}: {
  entries: Entry[];
  label: string;
  language?: string;
  layout: "tabs" | "accordion" | "carousel" | "numbered" | "index" | "comparison";
}) {
  const items = useVisibleEntries(entries);
  if (!items.length) return null;
  if (layout === "comparison")
    return (
      <PricingComparison
        items={items}
        label={label}
        labels={getMessages(language?.split("-")[0] === "tr" ? "tr" : "en").studio.sectionLayouts}
      />
    );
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
