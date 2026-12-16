import "./home.css";

import { getMessages, type Locale } from "@shared/i18n";

import { RevealCard } from "../../cards/reveal-card";
import { Section } from "../../sections/section";

export function HomeFAQSection({ locale = "en" }: { locale?: Locale }) {
  const { homeFAQSection: copy } = getMessages(locale).home;
  return (
    <Section
      aria-labelledby="questions-title"
      className="home-container home-faq max-w-none p-0"
      id="questions"
    >
      <div className="home-section-intro">
        <p className="home-eyebrow">{copy.eyebrow}</p>
        <h2 id="questions-title">
          {copy.title1}
          <br />
          <span>{copy.title2}</span>
        </h2>
      </div>
      <div className="home-faq-list grid min-w-0 content-start gap-sm">
        {copy.items.map(({ question, answer }) => (
          <RevealCard
            className="[&_h3]:text-sm"
            details={<p>{answer}</p>}
            heading={question}
            key={question}
            subject={question}
          />
        ))}
      </div>
    </Section>
  );
}
