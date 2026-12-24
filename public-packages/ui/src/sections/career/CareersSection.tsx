import { SectionFrame } from "../../section/section-frame";
import { SectionHeading } from "../../section/section-heading";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";
import { RoleRow } from "./RoleRow";

export function CareersSection(props: SectionProps) {
  const { section, language } = props;
  if (section.options?.layout !== "careers-openings") {
    return <SectionItemsFrame {...props} type="careers" />;
  }
  if (!section.visible || (!section.items.length && !section.options.description)) return null;

  const headingId = `${section.id}-heading`;
  return (
    <SectionFrame
      className="@container scroll-mt-24"
      context="composed"
      id={section.id}
      labelledBy={headingId}
      layout="careers-openings"
      sectionType="careers"
    >
      <div className="grid min-w-0 gap-lg @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SectionHeading
          description={section.options.description}
          id={headingId}
          level={2}
          title={section.title}
        />
        {section.items.length > 0 && (
          <ul className="m-0 grid min-w-0 list-none gap-sm p-0">
            {section.items.map((item, index) => (
              <li className="min-w-0 wrap-anywhere" key={item.id}>
                <RoleRow
                  body={<SectionItemContent item={item} language={language} />}
                  open={index === 0}
                  title={item.title}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </SectionFrame>
  );
}
