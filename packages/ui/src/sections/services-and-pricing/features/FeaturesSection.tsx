import "./features-section.css";

import { Bookmark, Filter, Link } from "lucide-react";

import { Card } from "../../../cards";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../display/media/ItemMedia";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";

const featureIcons = { bookmark: Bookmark, filter: Filter, link: Link };

type FeatureItem = SectionProps["section"]["items"][number];

function FeatureTitle({ item, showIcon = true }: { item: FeatureItem; showIcon?: boolean }) {
  const Icon = showIcon && item.featureIcon ? featureIcons[item.featureIcon] : null;
  return (
    <h3 className="feature-layout-title">
      {Icon && <Icon aria-hidden="true" className="size-6 shrink-0 text-primary" />}
      <span>{item.title}</span>
    </h3>
  );
}

export function FeaturesSection(props: SectionProps) {
  const { section, language } = props;
  const { description, layout } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  if (layout !== "features-bento" && layout !== "features-walkthrough") {
    return (
      <section
        aria-labelledby={`${section.id}-heading`}
        className={sectionPresentationClassName(
          section.composition ?? "features",
          "features",
          "cards",
        )}
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="features"
        id={section.id}
      >
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        {description && <p className={presenterStyles.element8}>{description}</p>}
        <ItemCollections {...props} />
      </section>
    );
  }
  const headingId = `${section.id}-heading`;
  const walkthrough = layout === "features-walkthrough";
  const lead = section.items[0];
  const walkthroughPreview = walkthrough && lead?.imageUrl ? lead : undefined;
  return (
    <section
      aria-labelledby={headingId}
      className="feature-layout @container scroll-mt-24 min-w-0 wrap-anywhere"
      data-section-layout={layout}
      data-section-type="features"
      id={section.id}
    >
      <SectionHeading description={description} id={headingId} level={2} title={section.title} />
      {lead && (
        <div
          className="feature-layout-content"
          data-preview={walkthroughPreview ? "true" : undefined}
        >
          {walkthroughPreview && (
            <div className="feature-layout-media">
              <ItemMedia item={walkthroughPreview} language={language} video={false} />
            </div>
          )}
          {/* biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden. */}
          <ul className="feature-layout-items" role="list">
            {section.items.map((item) => {
              const content = (
                <div className="feature-layout-body" key={item.id}>
                  <ItemContent
                    hideMedia={
                      item === walkthroughPreview || (!walkthrough && Boolean(item.imageUrl))
                    }
                    item={item}
                    language={language}
                  />
                </div>
              );
              return walkthrough ? (
                <li className="feature-layout-row" key={item.id}>
                  <Separator className="mb-md" />
                  <FeatureTitle item={item} />
                  {content}
                </li>
              ) : (
                <Card
                  asChild
                  className="feature-layout-card"
                  interaction="static"
                  key={item.id}
                  layout="plain"
                >
                  <li>
                    {item.imageUrl && (
                      <div className="feature-layout-media">
                        <ItemMedia item={item} language={language} video={false} />
                      </div>
                    )}
                    <FeatureTitle item={item} showIcon={!item.imageUrl} />
                    {content}
                  </li>
                </Card>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
