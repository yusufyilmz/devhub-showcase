import { Media } from "../displays/media";
import { getSocialWork } from "../displays/media/social-work";
import { getPortfolioCopy } from "../portfolio/languages";
import { Section } from "../section/section";
import { SectionCollection } from "../section/section-collection";
import type { SectionItem } from "../section/types";
import { safeLink as isWebLink } from "../utils/safe-link";
import { PreviewEmbed } from "./content/PreviewEmbed";
import { RenderSection } from "./RenderSection";
import { customPortfolioSectionClassName, customPortfolioSectionInlineStyle1 } from "./styles";
import type { SectionProps } from "./types";

export function CustomPortfolioSection(props: SectionProps) {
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
  // Older free-form sections used cards for text and a simple numbered list for steps.
  const view =
    section.renderer === "text"
      ? "cards"
      : section.renderer === "steps"
        ? "timeline"
        : section.renderer;
  return (
    <Section
      aria-labelledby={`${section.id}-heading`}
      className={customPortfolioSectionClassName(section.composition ?? "custom")}
      id={section.id}
      layout="custom"
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      <SectionCollection
        columns={section.options?.columns ?? 3}
        items={items}
        label={section.title}
        view={view}
      />
    </Section>
  );
}
