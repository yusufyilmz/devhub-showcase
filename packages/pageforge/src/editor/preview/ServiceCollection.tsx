"use client";

import { type ReactNode, useSyncExternalStore } from "react";

import { getMessages } from "@shared/i18n";
import type { PageForgeDevice, PageForgeSectionNode } from "@shared/types/page";
import { ItemCollections } from "@shared/ui/item-collections";
import { ContentTabs } from "@shared/ui/tabs";

import { PricingComparison } from "./PricingComparison";

type Entry = {
  id: string;
  title: string;
  content: ReactNode;
  details?: string[];
  visibility?: PageForgeSectionNode["visibility"];
};

// Match the public visibility classes. A hidden panel must not be selectable by
// its tab, accordion trigger, index link or carousel navigation after a resize.
function subscribe(notify: () => void) {
  const queries = ["(min-width: 48rem)", "(min-width: 64rem)"].map((query) =>
    window.matchMedia(query),
  );
  for (const query of queries) query.addEventListener("change", notify);
  return () => {
    for (const query of queries) query.removeEventListener("change", notify);
  };
}
function currentDevice(): PageForgeDevice {
  if (window.matchMedia("(min-width: 64rem)").matches) return "desktop";
  if (window.matchMedia("(min-width: 48rem)").matches) return "tablet";
  return "phone";
}
const unknownDevice = () => undefined;
const skip = () => () => {};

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
  const responsive = entries.some(({ visibility }) => visibility);
  const device = useSyncExternalStore(
    responsive ? subscribe : skip,
    responsive ? currentDevice : unknownDevice,
    unknownDevice,
  );
  const items = entries.filter(({ visibility }) =>
    device ? visibility?.[device] !== false : !Object.values(visibility ?? {}).includes(false),
  );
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
