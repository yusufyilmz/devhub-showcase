import "./clients-section.css";

import { cn } from "cn";

import { getSocialWork } from "@internal/types";
import { Card } from "@mydevstudio/ui/card";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { ItemCollections } from "../content/ItemCollections";
import { ItemContent } from "../content/ItemContent";
import { ItemMedia } from "../content/ItemMedia";
import { isSectionImage } from "../content/section-image";
import { SectionFrame, sectionFrameProseClassName } from "../frame/section-frame";
import type { SectionProps } from "../types";

export function ClientsSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const alignment = section.options?.alignment ?? "left";
  return (
    <SectionFrame
      className={cn(
        "scroll-mt-24",
        alignment === "center" && "text-center",
        alignment === "right" && "text-end",
      )}
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      sectionType="clients"
      width="contained"
    >
      {section.renderer === "gallery" ? (
        <ClientMarks {...props} />
      ) : (
        <div className={sectionFrameProseClassName}>
          <ItemCollections {...props} />
        </div>
      )}
    </SectionFrame>
  );
}

function ClientMarks({ language, section }: SectionProps) {
  if (!section.items.length) return null;
  return (
    <div className="client-marks" data-single-column={section.options?.columns === 1}>
      {/* biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden. */}
      <ul className="client-marks-list" role="list">
        {section.items.map((item) => {
          const mark = isSectionImage(item.imageUrl) && !getSocialWork(item.url);
          return (
            <Card
              asChild
              className="client-mark-card"
              interaction="static"
              key={item.id}
              layout="plain"
            >
              <li>
                {mark && (
                  <div className="client-mark-image">
                    <ItemMedia item={item} language={language} video={false} />
                  </div>
                )}
                <div className="client-mark-description">
                  <h3>{item.title}</h3>
                  <ItemContent hideMedia={mark} item={item} language={language} />
                </div>
              </li>
            </Card>
          );
        })}
      </ul>
    </div>
  );
}
