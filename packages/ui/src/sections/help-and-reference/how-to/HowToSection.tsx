import { getPortfolioCopy } from "@shared/types";
import { ScrollProcess, type ScrollProcessStep } from "@shared/ui-v2/scroll-process";

import { ItemCollections } from "../../../display/collection-view/ItemCollections";
import { ItemContent } from "../../../display/collection-view/ItemContent";
import { ItemMedia } from "../../../display/media/ItemMedia";
import { presenterStyles, sectionPresentationClassName } from "../../styles";
import type { SectionProps } from "../../types";

/** Layout id that presents the steps as a scroll-driven orbit (opt-in, from the section's layout). */
export const howToScrollOrbitLayout = "how-to-scroll-orbit";

export function HowToSection(props: SectionProps) {
  const { section, language } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  const scrollOrbit =
    section.options?.layout === howToScrollOrbitLayout && section.items.length > 0;
  const steps: ScrollProcessStep[] = section.items.map((item) => ({
    description: <ItemContent hideMedia item={item} language={language} />,
    id: item.id,
    // ItemMedia decides what to show; a social link needs it even without an image.
    media: <ItemMedia item={item} language={language} video={false} />,
    title: item.title,
  }));
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "how-to", "how-to", "steps")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-presentation={scrollOrbit ? "scroll-orbit" : "steps"}
      data-section-type="how-to"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      {scrollOrbit ? (
        <ScrollProcess
          formatCounter={(current, total) =>
            getPortfolioCopy(language)
              .stepCounter.replace("{current}", String(current))
              .replace("{total}", String(total))
          }
          label={section.title}
          steps={steps}
        />
      ) : (
        <ItemCollections {...props} />
      )}
    </section>
  );
}
