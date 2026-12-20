import "./cta-section.css";

import { ArrowUpRight } from "lucide-react";

import { getPortfolioCopy, getSocialWork } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { CTABlock } from "@mydevstudio/ui/cta-block";

import { isWebLink } from "../../is-web-link";
import { ItemCollections } from "../content/ItemCollections";
import { ItemContent } from "../content/ItemContent";
import { CollectionFrame } from "../frame/CollectionFrame";
import type { SectionProps } from "../types";

export function CTASection(props: SectionProps) {
  const { section, language } = props;
  if (section.renderer !== "cards") {
    if (!section.visible || (!section.items.length && !section.options?.description)) return null;
    return (
      <CollectionFrame section={section} type="cta">
        <ItemCollections {...props} />
      </CollectionFrame>
    );
  }
  const { description, actionUrl } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description && !actionUrl)) return null;
  const actions = section.items.filter((item) => isWebLink(item.url));
  const details = section.items.filter(
    (item) =>
      !isWebLink(item.url) ||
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
        actions.length > 0 || (actionUrl && isWebLink(actionUrl)) || details.length > 0 ? (
          <div className="cta-section-action-panel">
            <div className="flex min-w-0 flex-wrap gap-s">
              {actions.length > 0 ? (
                actions.map((item, index) => (
                  <Button
                    endIcon={<ArrowUpRight />}
                    href={item.url}
                    key={item.id}
                    variant={index === 0 ? "default" : "outline"}
                  >
                    {item.title}
                  </Button>
                ))
              ) : actionUrl && isWebLink(actionUrl) ? (
                <Button endIcon={<ArrowUpRight />} href={actionUrl} variant="default">
                  {getPortfolioCopy(language).exploreWork}
                </Button>
              ) : null}
            </div>
            {details.length > 0 && (
              <div className="grid min-w-0 max-w-prose gap-s text-sm text-muted-foreground">
                {details.map((item) => (
                  <div key={item.id}>
                    {!isWebLink(item.url) && <h3 className="text-base">{item.title}</h3>}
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
