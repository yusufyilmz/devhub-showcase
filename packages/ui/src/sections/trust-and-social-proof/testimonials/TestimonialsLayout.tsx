import "./testimonials-layout.css";

import { getNameInitials } from "@shared/config";
import { safeLink } from "@shared/utils";

import { Card } from "../../../cards";
import { Avatar, AvatarFallback, AvatarImage } from "../../../core/avatar";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { SectionHeading } from "../../../typography";
import type { SectionProps } from "../../types";

type Testimonial = SectionProps["section"]["items"][number];

function TestimonialQuote({
  item,
  language,
  artwork,
}: Pick<SectionProps, "language"> & { item: Testimonial; artwork?: boolean }) {
  const attribution = [item.value, item.period].filter(Boolean).join(" · ");
  const hasQuote = item.body.trim().length > 0;
  const hasContent = hasQuote || Boolean(item.details?.length || item.code);
  return (
    <>
      {hasQuote && (
        <span aria-hidden="true" className="testimonial-quote-mark">
          “
        </span>
      )}
      {hasContent && (
        <div className="testimonial-quote-body">
          <ItemContent
            hideLink
            hideMedia
            hideMetadata
            item={item}
            language={language}
            quote={hasQuote}
          />
        </div>
      )}
      <figcaption className="testimonial-quote-speaker">
        <Avatar aria-hidden="true" size="lg">
          {!artwork && isSectionImage(item.imageUrl) && (
            <AvatarImage alt="" referrerPolicy="no-referrer" src={item.imageUrl} />
          )}
          <AvatarFallback>{getNameInitials(item.title)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <strong>{safeLink(item.url) ? <a href={item.url}>{item.title}</a> : item.title}</strong>
          {attribution && <p className="testimonial-quote-attribution">{attribution}</p>}
        </div>
      </figcaption>
    </>
  );
}

export function TestimonialsLayout({
  language,
  layout,
  section,
}: SectionProps & { layout: "testimonials-quote-pair" | "testimonials-project-spotlight" }) {
  const headingId = `${section.id}-heading`;
  const spotlight = layout === "testimonials-project-spotlight" ? section.items[0] : undefined;
  const artwork = isSectionImage(spotlight?.imageUrl) ? spotlight.imageUrl : undefined;
  const quotes = spotlight ? section.items.slice(1) : section.items;
  return (
    <section
      aria-labelledby={headingId}
      className="testimonials-layout min-w-0 scroll-mt-24 wrap-anywhere"
      data-section-layout={layout}
      data-section-type="testimonials"
      id={section.id}
    >
      <SectionHeading
        description={section.options?.description}
        id={headingId}
        level={2}
        title={section.title}
      />
      {spotlight && (
        <div className="testimonial-spotlight" data-artwork={artwork ? "true" : undefined}>
          {artwork && (
            // biome-ignore lint/performance/noImgElement: user supplied URL; the browser loads it directly, never the app server.
            <img
              alt=""
              className="testimonial-spotlight-artwork"
              height={600}
              loading="lazy"
              referrerPolicy="no-referrer"
              src={artwork}
              width={800}
            />
          )}
          <figure className="testimonial-spotlight-quote">
            <TestimonialQuote artwork item={spotlight} language={language} />
          </figure>
        </div>
      )}
      {quotes.length > 0 && (
        <div className="testimonial-pair">
          {quotes.map((item) => (
            <Card
              asChild
              className="testimonial-pair-card"
              interaction="static"
              key={item.id}
              layout="plain"
            >
              <figure>
                <TestimonialQuote item={item} language={language} />
              </figure>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
