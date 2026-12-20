import "./awards-section.css";

import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { CertificationsLayout } from "./CertificationsLayout";

export function AwardsSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.options?.layout === "awards-certifications") {
    return <CertificationsLayout {...props} />;
  }
  return (
    <SectionItemsFrame {...props} type="awards">
      {section.renderer === "cards" ? <AwardRows {...props} /> : null}
    </SectionItemsFrame>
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
              <SectionItemContent item={{ ...item, period: undefined }} language={language} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
