/** biome-ignore-all lint/complexity/noExcessiveCognitiveComplexity: todo*/

import "./cta-section.css";

import { ArrowUpRight } from "lucide-react";

import { getPortfolioCopy, getSocialWork } from "@shared/types";
import { safeLink } from "@shared/utils";

import { CTABlock } from "../../../actions/cta-block/CTABlock";
import { StudioButton } from "../../../actions/studio-button";
import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";

export function CTASection(props: SectionProps) {
  const { section, language } = props;
  if (section.renderer !== "cards") {
    if (!section.visible || (!section.items.length && !section.options?.description)) return null;
    return (
      <section
        aria-labelledby={`${section.id}-heading`}
        className={sectionPresentationClassName(section.composition ?? "cta", "cta", "cards")}
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="cta"
        id={section.id}
      >
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        {section.options?.description && (
          <p className={presenterStyles.element8}>{section.options.description}</p>
        )}
        <ItemCollections {...props} />
      </section>
    );
  }
  const { description, actionUrl } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description && !actionUrl)) return null;
  const actions = section.items.filter((item) => safeLink(item.url));
  const details = section.items.filter(
    (item) =>
      !safeLink(item.url) ||
      item.body ||
      item.imageUrl ||
      item.value ||
      item.period ||
      item.details?.length ||
      item.code ||
      getSocialWork(item.url),
  );
  return (
    <CTABlock
      actions={
        actions.length > 0 || (actionUrl && safeLink(actionUrl)) || details.length > 0 ? (
          <div className="cta-section-action-panel">
            <div className="flex min-w-0 flex-wrap gap-s">
              {actions.length > 0 ? (
                actions.map((item, index) => (
                  <StudioButton
                    endIcon={<ArrowUpRight />}
                    href={item.url}
                    key={item.id}
                    variant={index === 0 ? "default" : "outline"}
                  >
                    {item.title}
                  </StudioButton>
                ))
              ) : actionUrl && safeLink(actionUrl) ? (
                <StudioButton endIcon={<ArrowUpRight />} href={actionUrl} variant="default">
                  {getPortfolioCopy(language).exploreWork}
                </StudioButton>
              ) : null}
            </div>
            {details.length > 0 && (
              <div className="grid min-w-0 max-w-prose gap-s text-sm text-muted-foreground">
                {details.map((item) => (
                  <div key={item.id}>
                    {!safeLink(item.url) && <h3 className="text-base">{item.title}</h3>}
                    <ItemContent hideLink item={item} language={language} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : undefined
      }
      className="cta-conversion-section @container"
      data-section-type="cta"
      description={description}
      headingId={`${section.id}-heading`}
      id={section.id}
      title={section.title}
    />
  );
}
