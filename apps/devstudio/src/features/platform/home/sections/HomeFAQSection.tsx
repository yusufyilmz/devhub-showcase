import "./home.css";

import { getMessages, type Locale } from "@internal/config/i18n";
import { Eyebrow } from "@mystudio/ui/eyebrow";
import { FAQList } from "@mystudio/ui/faq-list";
import { Section } from "@mystudio/ui/section";

import { homeEyebrowClass } from "./styles";

export function HomeFAQSection({ locale = "en" }: { locale?: Locale }) {
  const { homeFAQSection: copy } = getMessages(locale).home;
  return (
    <Section
      aria-labelledby="questions-title"
      className="home-container home-faq max-w-none p-0"
      id="questions"
    >
      <div className="home-section-intro">
        <Eyebrow className={homeEyebrowClass}>{copy.eyebrow}</Eyebrow>
        <h2 id="questions-title">
          {copy.title1}
          <br />
          <span>{copy.title2}</span>
        </h2>
      </div>
      <FAQList items={copy.items} />
    </Section>
  );
}
