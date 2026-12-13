import "./awards-section.css";

import { cn } from "cn";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { SectionHeading } from "../../../typography/section-heading/SectionHeading";
import { SectionFrame, sectionFrameProseClassName } from "../../section/section-frame";
import type { SectionProps } from "../../types";
import { CertificationsLayout } from "./CertificationsLayout";

export function AwardsSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.options?.layout === "awards-certifications") {
    return <CertificationsLayout {...props} />;
  }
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
      sectionType="awards"
      width="contained"
    >
      {section.renderer === "cards" ? (
        <AwardRows {...props} />
      ) : (
        <div className={sectionFrameProseClassName}>
          <ItemCollections {...props} />
        </div>
      )}
    </SectionFrame>
  );
}

function AwardRows({ language, section }: SectionProps) {
  if (!section.items.length) return null;
  return (
    <div className="award-rows">
      {/* biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden. */}
      <ul className="award-rows-list" role="list">
        {section.items.map((item) => (
          <li className="award-row" key={item.id}>
            {item.period && <p className="award-row-period">{item.period}</p>}
            <div className="award-row-description">
              <h3>{item.title}</h3>
              <ItemContent item={{ ...item, period: undefined }} language={language} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
