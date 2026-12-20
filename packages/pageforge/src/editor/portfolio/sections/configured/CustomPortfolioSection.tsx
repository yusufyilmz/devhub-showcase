import { getPortfolioCopy, getSocialWork } from "@internal/types";
import { Masonry } from "@mydevstudio/ui/masonry";
import { Media } from "@mydevstudio/ui/media";

import { isWebLink } from "../../is-web-link";
import { PreviewEmbed } from "../content/PreviewEmbed";
import { SectionAccordion } from "../frame/SectionAccordion";
import { SectionCarousel } from "../frame/SectionCarousel";
import { SectionGrid } from "../frame/SectionGrid";
import { SectionItemCard } from "../frame/SectionItemCard";
import { SectionTabs } from "../frame/SectionTabs";
import type { SectionItem } from "../frame/types";
import { RenderSection } from "../RenderSection";
import { customPortfolioSectionClassName, customPortfolioSectionInlineStyle1 } from "./styles";
import type { CustomPortfolioSectionOptions, CustomViewOptions } from "./types";

export function CustomPortfolioSection(props: CustomPortfolioSectionOptions) {
  const { section, language } = props;
  if (section.sectionType) return <RenderSection {...props} />;
  if (!section.visible || !section.items.length) return null;
  const text = getPortfolioCopy(language);
  const items: SectionItem[] = section.items.map((item) => ({
    content: (
      <>
        {(item.imageUrl || getSocialWork(item.url)) && (
          <PreviewEmbed>
            <Media
              className="rounded-none border-0 p-0 shadow-none"
              imageUrl={item.imageUrl}
              loadLabel={text.loadVideo}
              sourceUrl={getSocialWork(item.url) ? item.url : undefined}
              title={item.title}
              unloadLabel={text.unloadVideo}
              youtubeId={
                section.composition === "youtube" ? getSocialWork(item.url)?.id : undefined
              }
            />
          </PreviewEmbed>
        )}
        {item.body
          .split(/\n\s*\n/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p
              className={
                section.composition === "testimonials"
                  ? "testimonial-quote border-l-2 border-primary pl-4 italic"
                  : undefined
              }
              // biome-ignore lint/suspicious/noArrayIndexKey: positional list; the item has no stable id.
              key={`${item.id}-${index}`}
              style={customPortfolioSectionInlineStyle1}
            >
              {paragraph}
            </p>
          ))}
        {isWebLink(item.url) && !getSocialWork(item.url) && <a href={item.url}>{item.title} ↗</a>}
      </>
    ),
    id: item.id,
    title: item.title,
  }));
  const view = { items, label: section.title };
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={customPortfolioSectionClassName(section.composition ?? "custom")}
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      <CustomView columns={section.options?.columns} renderer={section.renderer} {...view} />
    </section>
  );
}
function CustomView({ renderer, items, label, columns }: CustomViewOptions) {
  switch (renderer) {
    case "gallery":
      return <SectionGrid {...{ items, label }} variant="gallery" />;
    case "masonry":
      return (
        <Masonry
          className={columns === 4 ? "lg:columns-4!" : undefined}
          columns={columns === 1 || columns === 2 ? columns : 3}
        >
          {items.map((item) => (
            <SectionItemCard item={item} key={item.id} />
          ))}
        </Masonry>
      );
    case "timeline":
    case "steps":
      return (
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              {item.content}
            </li>
          ))}
        </ol>
      );
    case "text":
    case "cards":
      return <SectionGrid items={items} label={label} />;
    case "accordion":
      return <SectionAccordion items={items} label={label} />;
    case "tabs":
      return <SectionTabs items={items} label={label} />;
    case "carousel":
      return <SectionCarousel items={items} label={label} />;
    case "list":
      return (
        <div>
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
