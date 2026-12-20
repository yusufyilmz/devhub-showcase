import "./clients-section.css";

import { Card } from "../../cards/card";
import { getSocialWork } from "../../displays/media/social-work";
import { ItemMedia } from "../content/ItemMedia";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItemsFrame } from "../content/SectionItems";
import { isSectionImage } from "../content/section-image";
import type { SectionProps } from "../types";

export function ClientsSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <SectionItemsFrame {...props} type="clients">
      {section.renderer === "gallery" ? <ClientMarks {...props} /> : null}
    </SectionItemsFrame>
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
                  <SectionItemContent hideMedia={mark} item={item} language={language} />
                </div>
              </li>
            </Card>
          );
        })}
      </ul>
    </div>
  );
}
