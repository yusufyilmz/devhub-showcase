import { getMessages, type Locale } from "@internal/config/i18n";
import { FAQBlock } from "@mystudio/ui/sections/help";

export function HomeFAQSection({ locale = "en" }: { locale?: Locale }) {
  const { homeFAQSection: copy } = getMessages(locale).home;
  return (
    <FAQBlock
      accent={copy.title2}
      eyebrow={copy.eyebrow}
      headingId="questions-title"
      id="questions"
      items={copy.items.map(({ answer, question }) => ({
        content: answer,
        id: question,
        title: question,
      }))}
      title={copy.title1}
      variant="landing"
    />
  );
}
