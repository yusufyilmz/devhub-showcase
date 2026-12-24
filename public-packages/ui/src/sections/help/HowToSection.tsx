import { ScrollProcess, type ScrollProcessStep } from "../../effects/scroll-process";
import { Section } from "../../section/section";
import { ItemMedia } from "../content/ItemMedia";
import { SectionItemContent } from "../content/SectionItemContent";
import { SectionItems } from "../content/SectionItems";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

/** Layout id that presents the steps as a scroll-driven orbit (opt-in, from the section's layout). */
export const howToScrollOrbitLayout = "how-to-scroll-orbit";

export function HowToSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const scrollOrbit =
    section.options?.layout === howToScrollOrbitLayout && section.items.length > 0;
  const steps: ScrollProcessStep[] = section.items.map((item) => ({
    description: <SectionItemContent hideMedia item={item} language={language} />,
    id: item.id,
    media: item.imageUrl ? <ItemMedia item={item} language={language} video={false} /> : undefined,
    title: item.title,
  }));
  return (
    <Section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "how-to", "how-to", "steps")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-presentation={scrollOrbit ? "scroll-orbit" : "steps"}
      data-section-type="how-to"
      id={section.id}
      layout="custom"
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.description}>{section.options.description}</p>
      )}
      {scrollOrbit ? (
        <ScrollProcess label={section.title} steps={steps} />
      ) : (
        <SectionItems {...props} />
      )}
    </Section>
  );
}
