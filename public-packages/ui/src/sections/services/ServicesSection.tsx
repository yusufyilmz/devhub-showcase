import "./services-section.css";

import { Section } from "../../section/section";
import { SectionItems } from "../content/SectionItems";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { ServicesEditorial } from "./ServicesEditorial";
import { ServicesIndex, ServicesPackages } from "./ServicesLayouts";

export function ServicesSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.options?.layout === "services-editorial") return <ServicesEditorial {...props} />;
  if (section.options?.layout === "services-packages") return <ServicesPackages {...props} />;
  if (section.options?.layout === "services-index") return <ServicesIndex {...props} />;
  const grid = section.renderer === "cards" || section.renderer === "gallery";
  const heading = (
    <>
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.description}>{section.options.description}</p>
      )}
    </>
  );
  return (
    <Section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "services",
        "services",
        "cards",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="services"
      data-services-grid={grid ? section.renderer : undefined}
      data-services-renderer={section.renderer}
      id={section.id}
      layout="custom"
    >
      {grid && section.items.length > 0 ? (
        <div className="services-grid-layout">
          <header className="services-grid-intro">{heading}</header>
          <SectionItems {...props} />
        </div>
      ) : (
        <>
          {heading}
          <SectionItems {...props} />
        </>
      )}
    </Section>
  );
}
