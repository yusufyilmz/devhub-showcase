import "../../sections/section/sections.css";

import { Card } from "../../cards";
import {
  MasonryGrid,
  SectionAccordion,
  SectionCarousel,
  SectionGrid,
  type SectionItem,
  SectionTabs,
} from "../../layout";
import { StepList } from "../../sections/how-to-section/StepList";
import { collectionViewClassName, presenterStyles } from "../../sections/styles";
import type { SectionProps } from "../../sections/types";
import { ItemContent } from "./ItemContent";

type ItemCollectionsProps = Pick<SectionProps, "language" | "section"> & {
  quote?: boolean;
  video?: boolean;
};

/** Lays out a section's items with the renderer stored on the section. */
export function ItemCollections({
  section,
  language,
  quote = false,
  video = false,
}: ItemCollectionsProps) {
  const items: SectionItem[] = section.items.map((item) => ({
    content: <ItemContent item={item} language={language} quote={quote} video={video} />,
    id: item.id,
    title: item.title,
  }));
  const props = { items, label: section.title, surface: "portfolio" as const };
  if (section.renderer === "accordion") return <SectionAccordion {...props} />;
  if (section.renderer === "tabs") return <SectionTabs {...props} />;
  if (section.renderer === "carousel") return <SectionCarousel {...props} />;
  if (["gallery", "cards"].includes(section.renderer))
    return (
      <SectionGrid {...props} variant={section.renderer === "gallery" ? "gallery" : "cards"} />
    );
  if (section.renderer === "masonry")
    return (
      <MasonryGrid columns={section.options?.columns}>
        {items.map((item) => (
          <Card asChild key={item.id} layout="plain" surface="portfolio">
            <article className="grid gap-xs p-[1.25rem]">
              <h3>{item.title}</h3>
              {item.content}
            </article>
          </Card>
        ))}
      </MasonryGrid>
    );
  if (section.renderer === "steps") return <StepList items={items} />;
  if (section.renderer === "timeline")
    return (
      <ol className={collectionViewClassName(section.renderer)}>
        {items.map((item) => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            {item.content}
          </li>
        ))}
      </ol>
    );
  return (
    <div className={presenterStyles.element5}>
      {items.map((item) => (
        <Card asChild key={item.id} layout="plain" surface="portfolio">
          <article>
            {section.renderer !== "text" && <h3>{item.title}</h3>}
            {item.content}
          </article>
        </Card>
      ))}
    </div>
  );
}
