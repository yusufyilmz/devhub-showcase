import type { Locale } from "@shared/i18n";
import { getMessages } from "@shared/i18n";

import { Section } from "../section";
import { capabilitiesStyles } from "./styles";

export function HomeCapabilitiesSection({ locale = "en" }: { locale?: Locale }) {
  const { homeCapabilitiesSection } = getMessages(locale).home;
  return (
    <Section asChild>
      <section
        aria-label={homeCapabilitiesSection.ariaLabel}
        className={capabilitiesStyles.element1}
      >
        <span>{homeCapabilitiesSection.eyebrow}</span>
        <span>{homeCapabilitiesSection.projects}</span>
        <i aria-hidden="true">✳</i>
        <span>{homeCapabilitiesSection.experience}</span>
        <i aria-hidden="true">✳</i>
        <span>{homeCapabilitiesSection.personality}</span>
        <i aria-hidden="true">✳</i>
        <span>{homeCapabilitiesSection.nextChapter}</span>
      </section>
    </Section>
  );
}
