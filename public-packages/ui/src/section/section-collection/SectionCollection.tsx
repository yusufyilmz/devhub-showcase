import { Card } from "../../cards/card";
import { Masonry } from "../../collections/masonry";
import { SectionAccordion } from "../section-accordion";
import { SectionCarousel } from "../section-carousel";
import { SectionGrid } from "../section-grid";
import { SectionItemCard } from "../section-item-card";
import { SectionTabs } from "../section-tabs";
import type { SectionCollectionOptions } from "../types";

export type SectionCollectionProps = SectionCollectionOptions & {
  view:
    | "accordion"
    | "tabs"
    | "carousel"
    | "gallery"
    | "cards"
    | "masonry"
    | "timeline"
    | "list"
    | "paragraphs";
  defaultOpenItemId?: string;
  columns?: 1 | 2 | 3 | 4;
  listClassName?: string;
  timelineClassName?: string;
  plainMasonry?: boolean;
};

/** One view selector for registered templates, profile sections and older free-form content. */
export function SectionCollection({
  view,
  items,
  label,
  sectionId,
  defaultOpenItemId,
  columns,
  plainMasonry,
  timelineClassName,
  listClassName,
}: SectionCollectionProps) {
  const props = { items, label, sectionId };
  switch (view) {
    case "accordion":
      return <SectionAccordion {...props} defaultOpenItemId={defaultOpenItemId} />;
    case "tabs":
      return <SectionTabs {...props} />;
    case "carousel":
      return <SectionCarousel {...props} />;
    case "gallery":
    case "cards":
      return <SectionGrid {...props} variant={view} />;
    case "masonry":
      return (
        <Masonry
          className={columns === 4 ? "lg:columns-4!" : undefined}
          columns={columns === 4 ? 3 : columns}
          id={sectionId}
        >
          {items.map((item) =>
            plainMasonry ? (
              <Card asChild key={item.id} layout="plain">
                <article className="grid gap-xs p-[1.25rem]">
                  <h3>{item.title}</h3>
                  {item.content}
                </article>
              </Card>
            ) : (
              <SectionItemCard item={item} key={item.id} />
            ),
          )}
        </Masonry>
      );
    case "timeline":
      return (
        <ol className={timelineClassName} id={sectionId}>
          {items.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              {item.content}
            </li>
          ))}
        </ol>
      );
    case "paragraphs":
    case "list":
      return (
        <div className={listClassName} id={sectionId}>
          {items.map((item) => (
            <article key={item.id}>
              <h3>{item.title}</h3>
              {item.content}
            </article>
          ))}
        </div>
      );
  }
}
