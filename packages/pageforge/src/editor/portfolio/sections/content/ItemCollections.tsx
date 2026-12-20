import { Card } from "@mydevstudio/ui/card";
import { Masonry } from "@mydevstudio/ui/masonry";

import { SectionAccordion } from "../frame/SectionAccordion";
import { SectionCarousel } from "../frame/SectionCarousel";
import { SectionGrid } from "../frame/SectionGrid";
import { SectionTabs } from "../frame/SectionTabs";
import type { SectionItem } from "../frame/types";
import { StepList } from "../how-to/StepList";
import { presenterStyles } from "../styles";
import type { SectionProps } from "../types";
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
  const props = { items, label: section.title };
  if (section.renderer === "accordion") return <SectionAccordion {...props} />;
  if (section.renderer === "tabs") return <SectionTabs {...props} />;
  if (section.renderer === "carousel") return <SectionCarousel {...props} />;
  if (["gallery", "cards"].includes(section.renderer))
    return (
      <SectionGrid {...props} variant={section.renderer === "gallery" ? "gallery" : "cards"} />
    );
  if (section.renderer === "masonry")
    return (
      <Masonry
        className={section.options?.columns === 4 ? "lg:columns-4!" : undefined}
        columns={section.options?.columns === 4 ? 3 : section.options?.columns}
      >
        {items.map((item) => (
          <Card asChild key={item.id} layout="plain">
            <article className="grid gap-xs p-[1.25rem]">
              <h3>{item.title}</h3>
              {item.content}
            </article>
          </Card>
        ))}
      </Masonry>
    );
  if (section.renderer === "steps") return <StepList items={items} />;
  if (section.renderer === "timeline")
    return (
      <ol className="section-timeline">
        {items.map((item) => (
          <li key={item.id}>
            <h3>{item.title}</h3>
            {item.content}
          </li>
        ))}
      </ol>
    );
  return (
    <div className={presenterStyles.prose}>
      {items.map((item) => (
        <Card asChild key={item.id} layout="plain">
          <article>
            {section.renderer !== "text" && <h3>{item.title}</h3>}
            {item.content}
          </article>
        </Card>
      ))}
    </div>
  );
}
