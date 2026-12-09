import { getMessages, type Locale } from "@shared/i18n";

import { FAQBlock } from "../help-and-reference/faq/FAQBlock";

export function HomeFAQSection({ locale = "en" }: { locale?: Locale }) {
  const { homeFAQSection } = getMessages(locale).home;
  return (
    <FAQBlock
      eyebrow={homeFAQSection.eyebrow}
      headingId="questions-title"
      id="questions"
      items={homeFAQSection.items.map(({ answer, question }) => ({
        content: <p>{answer}</p>,
        id: question,
        title: question,
      }))}
      title={
        <>
          {homeFAQSection.title1}
          <br />
          <span>{homeFAQSection.title2}</span>
        </>
      }
      variant="landing"
    />
  );
}
